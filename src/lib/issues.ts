import { getCollection, type CollectionEntry } from "astro:content";

export type Issue = CollectionEntry<"issues">;

export function issueSlug(issue: Issue): string {
  return String(issue.data.issue).padStart(3, "0");
}

export function issuePath(issue: Issue): string {
  return `/issues/${issueSlug(issue)}/`;
}

export async function getIssuesNewestFirst(): Promise<Issue[]> {
  const issues = await getCollection("issues");
  return issues.sort((a, b) => {
    const byDate = b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
    if (byDate !== 0) return byDate;
    return b.data.issue - a.data.issue;
  });
}

export function formatIssueDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
