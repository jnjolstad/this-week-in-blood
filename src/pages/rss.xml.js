import rss from "@astrojs/rss";
import { getIssuesNewestFirst, issuePath } from "../lib/issues";
import { SITE } from "../lib/site";

export async function GET(context) {
  const issues = await getIssuesNewestFirst();

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items: issues.map((issue) => ({
      title: issue.data.title,
      description: issue.data.description,
      pubDate: issue.data.pubDate,
      link: issuePath(issue),
    })),
    customData: "<language>en-gb</language>",
  });
}
