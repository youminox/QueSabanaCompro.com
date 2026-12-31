"use client";

import { AMAZON_TAG_ES, type AmazonLinkSpec } from "@/lib/amazon";

const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const CACHE_TTL_MS = 15 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 4500;
const MAX_SEARCH_QUERIES_PER_CHUNK = 6;
const MAX_ASINS_PER_CHUNK = 10;

export interface LiveAmazonItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface LiveAmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  partnerTag?: string;
}

export interface AmazonBundleResult {
  ok: boolean;
  live: boolean;
  items: Record<string, LiveAmazonItem>;
  searches: Record<string, LiveAmazonItem[]>;
  dimensions: string[];
  variations: LiveAmazonVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<LiveAmazonItem | null>>();
const searchCache = new Map<string, CacheEntry<LiveAmazonItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: LiveAmazonVariation[] }>
>();
const inFlightBundles = new Map<string, Promise<AmazonBundleResult>>();
const inFlightSearches = new Map<string, Promise<LiveAmazonItem[]>>();
const inFlightVariations = new Map<
  string,
  Promise<{ dimensions: string[]; variations: LiveAmazonVariation[] }>
>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  if (arr.length === 0) return [];
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

async function postAmazonProducts(payload: Record<string, unknown>): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const partnerTag = (req.partnerTag || AMAZON_TAG_ES).trim().toLowerCase();
  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, LiveAmazonItem> = {};
  const searches: Record<string, LiveAmazonItem[]> = {};
  let dimensions: string[] = [];
  let variations: LiveAmazonVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = getCached(itemCache, `${partnerTag}:${asin}`);
    if (cached !== undefined) {
      if (cached) items[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchCache, `${partnerTag}:${q.toLowerCase()}`);
    if (cached !== undefined) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVarAsin = "";
  if (cleanVarAsin) {
    const cachedVar = getCached(variationCache, `${partnerTag}:${cleanVarAsin}`);
    if (cachedVar !== undefined) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needVarAsin = cleanVarAsin;
    }
  }

  if (missingAsins.length === 0 && missingQueries.length === 0 && !needVarAsin) {
    const hasLive =
      Object.keys(items).length > 0 ||
      Object.values(searches).some((arr) => arr.length > 0) ||
      variations.length > 0;
    return { ok: true, live: hasLive, items, searches, dimensions, variations };
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CHUNK);
  const queryChunks = chunkArray(missingQueries, MAX_SEARCH_QUERIES_PER_CHUNK);
  const numCalls = Math.max(asinChunks.length, queryChunks.length, needVarAsin ? 1 : 0);

  let firstReason: string | undefined;

  const callPromises: Promise<void>[] = [];
  for (let i = 0; i < numCalls; i++) {
    const chunkAsins = asinChunks[i] || [];
    const chunkQueries = queryChunks[i] || [];
    const chunkVarAsin = i === 0 ? needVarAsin : "";

    const flightKey = JSON.stringify({
      tag: partnerTag,
      a: chunkAsins,
      q: chunkQueries,
      v: chunkVarAsin,
    });

    let p = inFlightBundles.get(flightKey);
    if (!p) {
      p = (async (): Promise<AmazonBundleResult> => {
        const data = await postAmazonProducts({
          action: "bundle",
          country: "ES",
          partner_tag: partnerTag,
          asins: chunkAsins,
          search_queries: chunkQueries,
          ...(chunkVarAsin ? { variation_asin: chunkVarAsin } : {}),
        });

        const resItems =
          data && typeof data.items === "object" && data.items !== null
            ? (data.items as Record<string, LiveAmazonItem>)
            : {};
        const resSearches =
          data && typeof data.searches === "object" && data.searches !== null
            ? (data.searches as Record<string, LiveAmazonItem[]>)
            : {};
        const resDimensions = Array.isArray(data?.dimensions)
          ? (data.dimensions as string[])
          : [];
        const resVariations = Array.isArray(data?.variations)
          ? (data.variations as LiveAmazonVariation[])
          : [];

        for (const asin of chunkAsins) {
          setCached(itemCache, `${partnerTag}:${asin}`, resItems[asin] || null);
        }
        for (const q of chunkQueries) {
          const found = Array.isArray(resSearches[q]) ? resSearches[q] : [];
          setCached(searchCache, `${partnerTag}:${q.toLowerCase()}`, found);
          for (const it of found) {
            if (it?.asin) {
              setCached(itemCache, `${partnerTag}:${it.asin}`, it);
            }
          }
        }
        if (chunkVarAsin) {
          setCached(variationCache, `${partnerTag}:${chunkVarAsin}`, {
            dimensions: resDimensions,
            variations: resVariations,
          });
        }

        return {
          ok: Boolean(data?.ok),
          live: Boolean(data?.live),
          items: resItems,
          searches: resSearches,
          dimensions: resDimensions,
          variations: resVariations,
          reason: typeof data?.reason === "string" ? data.reason : undefined,
        };
      })().finally(() => {
        inFlightBundles.delete(flightKey);
      });
      inFlightBundles.set(flightKey, p);
    }

    callPromises.push(
      p.then((res) => {
        Object.assign(items, res.items);
        Object.assign(searches, res.searches);
        if (chunkVarAsin) {
          dimensions = res.dimensions;
          variations = res.variations;
        }
        if (!firstReason && res.reason) firstReason = res.reason;
      })
    );
  }

  await Promise.allSettled(callPromises);

  const hasLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((arr) => arr.length > 0) ||
    variations.length > 0;

  return {
    ok: true,
    live: hasLive,
    items,
    searches,
    dimensions,
    variations,
    reason: hasLive ? undefined : firstReason,
  };
}

export async function fetchAmazonSearch(
  keywords: string,
  limit = 3,
  partnerTag = AMAZON_TAG_ES
): Promise<LiveAmazonItem[]> {
  const clean = keywords.trim();
  if (!clean) return [];
  const key = `${partnerTag.toLowerCase()}:${clean.toLowerCase()}`;
  const cached = getCached(searchCache, key);
  if (cached !== undefined) return cached.slice(0, limit);

  let p = inFlightSearches.get(key);
  if (!p) {
    p = (async () => {
      const data = await postAmazonProducts({
        action: "search",
        country: "ES",
        partner_tag: partnerTag,
        keywords: clean,
        limit: Math.min(Math.max(limit, 1), 6),
      });
      const results = Array.isArray(data?.results)
        ? (data.results as LiveAmazonItem[])
        : [];
      setCached(searchCache, key, results);
      return results;
    })().finally(() => {
      inFlightSearches.delete(key);
    });
    inFlightSearches.set(key, p);
  }

  const res = await p;
  return res.slice(0, limit);
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: LiveAmazonVariation[] }> {
  const clean = asin.trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };
  const key = `${partnerTag.toLowerCase()}:${clean}`;
  const cached = getCached(variationCache, key);
  if (cached !== undefined) return cached;

  let p = inFlightVariations.get(key);
  if (!p) {
    p = (async () => {
      const data = await postAmazonProducts({
        action: "variations",
        country: "ES",
        partner_tag: partnerTag,
        asin: clean,
      });
      const result = {
        dimensions: Array.isArray(data?.dimensions) ? (data.dimensions as string[]) : [],
        variations: Array.isArray(data?.variations)
          ? (data.variations as LiveAmazonVariation[])
          : [],
      };
      setCached(variationCache, key, result);
      return result;
    })().finally(() => {
      inFlightVariations.delete(key);
    });
    inFlightVariations.set(key, p);
  }

  return p;
}

export function resolveLiveItemForProduct(
  spec: Pick<AmazonLinkSpec, "asinES" | "queryES">,
  bundle: AmazonBundleResult | null
): {
  primary: LiveAmazonItem | null;
  alternatives: LiveAmazonItem[];
} {
  if (!bundle) return { primary: null, alternatives: [] };

  const asinKey = spec.asinES?.trim().toUpperCase();
  const byAsin = asinKey ? bundle.items[asinKey] || null : null;
  const searchList = bundle.searches[spec.queryES?.trim() || ""] || [];

  const primary = byAsin || searchList[0] || null;
  const alternatives = searchList.filter(
    (item) => item && item.asin !== primary?.asin && item.in_stock && !item.is_out_of_stock
  );

  return { primary, alternatives };
}

export function formatFetchedAtES(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Madrid",
    }).format(dt);
  } catch {
    return null;
  }
}
