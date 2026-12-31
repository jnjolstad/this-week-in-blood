export const SITE = {
  name: "This Week in Blood",
  url: "https://blood.njolstad.no",
  description:
    "An independent weekly roundup of the Blood programming language. Not affiliated with Anomaly.",
  github: "https://github.com/jnjolstad/this-week-in-blood",
  locale: "en",
} as const;

export const NAV = [
  { href: "/", label: "Issues" },
  { href: "/packages/", label: "Packages" },
  { href: "/about/", label: "About" },
] as const;
