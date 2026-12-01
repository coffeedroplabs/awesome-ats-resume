// Converts readme.md into a single static page in _site/ for GitHub Pages.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { marked } from "marked";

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

const title = "Awesome ATS Resume";
const description =
  "A curated list of resources on how applicant tracking systems read resumes, how to format them, and which free tools help check them.";

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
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
</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`;

await mkdir(new URL("../_site/", import.meta.url), { recursive: true });
await writeFile(new URL("../_site/index.html", import.meta.url), html);
console.log("Wrote _site/index.html");
