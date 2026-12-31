import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";

const dist = join(process.cwd(), "dist");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

function candidatesFor(urlPath) {
  const clean = urlPath.split("#")[0].split("?")[0];
  if (!clean || clean === "/") {
    return [join(dist, "index.html")];
  }

  const relativePath = clean.replace(/^\//, "");
  const options = [join(dist, relativePath)];

  if (clean.endsWith("/")) {
    options.push(join(dist, relativePath, "index.html"));
  } else {
    options.push(join(dist, `${relativePath}.html`));
    options.push(join(dist, relativePath, "index.html"));
  }

  return options;
}

async function exists(path) {
  try {
    const info = await stat(path);
    return info.isFile();
  } catch {
    return false;
  }
}

const files = (await walk(dist)).filter((file) => file.endsWith(".html"));
const missing = [];

for (const file of files) {
  const html = await readFile(file, "utf8");
  const hrefs = [...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)].map(
    (match) => match[1],
  );

  for (const href of hrefs) {
    if (
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("data:") ||
      href.startsWith("#")
    ) {
      continue;
    }

    const resolved = href.startsWith("/")
      ? href
      : `/${join(relative(dist, file), "..", href).replaceAll("\\", "/")}`;

    const found = (
      await Promise.all(candidatesFor(resolved).map((candidate) => exists(candidate)))
    ).some(Boolean);

    if (!found) {
      missing.push(`${relative(dist, file)} -> ${href}`);
    }
  }
}

if (missing.length > 0) {
  console.error("Broken internal links:");
  for (const item of missing) console.error(`- ${item}`);
  process.exit(1);
}

console.log(`Checked internal links in ${files.length} HTML files.`);
