import { getIssuesNewestFirst, issuePath } from "../lib/issues";
import { SITE } from "../lib/site";

export async function GET() {
  const issues = await getIssuesNewestFirst();
  const paths = [
    "/",
    "/about/",
    "/packages/",
    "/rss.xml",
    ...issues.map((issue) => issuePath(issue)),
  ];

  const urls = paths
    .map(
      (path) => `  <url>
    <loc>${new URL(path, SITE.url).href}</loc>
  </url>`,
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
