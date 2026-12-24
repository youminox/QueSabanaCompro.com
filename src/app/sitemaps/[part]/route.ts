import { NextResponse } from "next/server";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function GET(
  _req: Request,
  context: { params: Promise<{ part: string }> }
) {
  const { part } = await context.params;
  const cleanPart = part.replace(/\.xml$/i, "");

  let urls: { loc: string; lastmod: string; priority: string }[] = [];

  if (cleanPart === "paginas") {
    urls = [
      { loc: `${SITE_URL}/`, lastmod: LAUNCH_DATE_ISO, priority: "1.0" },
      { loc: `${SITE_URL}/calculadora-medidas/`, lastmod: LAUNCH_DATE_ISO, priority: "0.95" },
      { loc: `${SITE_URL}/guias/`, lastmod: LAUNCH_DATE_ISO, priority: "0.85" },
      { loc: `${SITE_URL}/buscador/`, lastmod: LAUNCH_DATE_ISO, priority: "0.7" },
      { loc: `${SITE_URL}/sobre-nosotros/`, lastmod: LAUNCH_DATE_ISO, priority: "0.6" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: LAUNCH_DATE_ISO, priority: "0.7" },
      { loc: `${SITE_URL}/aviso-afiliados-amazon/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { loc: `${SITE_URL}/politica-de-privacidad/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { loc: `${SITE_URL}/terminos-y-condiciones/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { loc: `${SITE_URL}/aviso-legal/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      ...CLUSTERS.map((c) => ({
        loc: `${SITE_URL}/categoria/${c.id}/`,
        lastmod: LAUNCH_DATE_ISO,
        priority: "0.85",
      })),
    ];
  } else {
    const cluster = getClusterById(cleanPart);
    if (!cluster) {
      return new NextResponse("Not found", { status: 404 });
    }
    const published = getPublishedArticlesByCluster(cluster.id);
    urls = published.map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.releaseAt,
      priority: a.type === "transactional" ? "0.9" : "0.8",
    }));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
