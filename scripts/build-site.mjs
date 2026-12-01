// Converts readme.md into a single static page in _site/ for GitHub Pages.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { marked } from "marked";

const SITE_URL = "https://coffeedroplabs.github.io/awesome-ats-resume/";
const REPO_URL = "https://github.com/coffeedroplabs/awesome-ats-resume";
const WORKHUNT_URL = "https://workhunt.ai";

const source = await readFile(new URL("../readme.md", import.meta.url), "utf8");
// GitHub-style heading ids so the Contents links resolve on the Pages copy.
const slug = (text) =>
  text.toLowerCase().trim().replace(/<[^>]*>/g, "").replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
marked.use({
  renderer: {
    heading({ tokens, depth }) {
      const inner = this.parser.parseInline(tokens);
      return `<h${depth} id="${slug(inner)}">${inner}</h${depth}>\n`;
    },
  },
});
// Highlight the maintainer's own entries on the Pages copy (the readme stays plain for awesome-lint).
const body = marked
  .parse(source, { gfm: true })
  .replace(
    /<li><a href="https:\/\/workhunt\.ai/g,
    '<li class="featured"><span class="tag">From the maintainers</span> <a href="https://workhunt.ai',
  );

const title = "Awesome ATS Resume: free ATS checkers, format rules and templates";
const description =
  "A curated list of resources on how applicant tracking systems read resumes, how to format them, and which free tools help check them.";
const buildDate = new Date().toISOString().slice(0, 10);

const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  url: SITE_URL,
  publisher: {
    "@type": "Organization",
    name: "workhunt.ai",
    url: WORKHUNT_URL,
  },
}).replace(/</g, "\\u003c");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE_URL}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${SITE_URL}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Awesome ATS Resume">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${jsonLd}</script>
<style>
  :root { color-scheme: light dark; }
  body { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; line-height: 1.6; max-width: 46rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { line-height: 1.2; }
  h2 { margin-top: 2.5rem; border-bottom: 1px solid #8884; padding-bottom: 0.25rem; }
  img { max-width: 100%; }
  code { font-size: 0.95em; }
  hr { margin: 2.5rem 0; border: 0; border-top: 1px solid #8884; }
  li.featured { list-style: none; margin: 0.75rem 0 0.75rem -1.25rem; padding: 0.75rem 1rem; border: 1px solid #4f7cff66; border-left: 4px solid #4f7cff; border-radius: 8px; background: #4f7cff14; }
  li.featured a { font-weight: 600; }
  .tag { display: inline-block; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #4f7cff; margin-right: 0.25rem; }
  footer { margin-top: 3rem; padding-top: 1rem; border-top: 1px solid #8884; font-size: 0.9rem; opacity: 0.85; }
</style>
</head>
<body>
<main>
${body}
</main>
<footer>
Maintained by the <a href="${WORKHUNT_URL}/?utm_source=awesome-ats-resume">workhunt.ai</a> team · <a href="${REPO_URL}">Source on GitHub</a>
</footer>
</body>
</html>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${buildDate}</lastmod>
  </url>
</urlset>
`;

await mkdir(new URL("../_site/", import.meta.url), { recursive: true });
await writeFile(new URL("../_site/index.html", import.meta.url), html);
await writeFile(new URL("../_site/robots.txt", import.meta.url), robots);
await writeFile(new URL("../_site/sitemap.xml", import.meta.url), sitemap);
// Stops GitHub Pages from running Jekyll, so files and folders starting with "_" are served.
await writeFile(new URL("../_site/.nojekyll", import.meta.url), "");
console.log("Wrote _site/index.html, robots.txt, sitemap.xml and .nojekyll");
