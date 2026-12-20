import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(import.meta.dirname, '..');
const distPublic = path.join(rootDir, 'dist', 'public');
const ssrEntryPath = path.join(rootDir, 'dist', 'ssr', 'entry-server.js');

const { render, routeSeo, injectRouteSeoIntoHtml } = await import(
  pathToFileURL(ssrEntryPath).href
);

const templatePath = path.join(distPublic, 'index.html');
const templateHtml = fs.readFileSync(templatePath, 'utf8');

// Preserve the clean SPA shell for dynamic routes (/go/:slug, /admin/*, /thank-you/:slug)
fs.writeFileSync(path.join(distPublic, 'spa-shell.html'), templateHtml, 'utf8');

function injectBody(html, renderedBody) {
  return html.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${renderedBody}</div>`,
  );
}

const routes = Object.keys(routeSeo);

for (const routePath of routes) {
  const renderedHtml = render(routePath);
  let pageHtml = injectRouteSeoIntoHtml(templateHtml, routePath, {
    includeNoscriptFallback: false,
  });
  pageHtml = injectBody(pageHtml, renderedHtml);

  if (routePath === '/') {
    fs.writeFileSync(path.join(distPublic, 'index.html'), pageHtml, 'utf8');
    continue;
  }

  const relPath = routePath.replace(/^\/+/, '');
  const outFile = path.join(distPublic, `${relPath}.html`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, pageHtml, 'utf8');
}

// Pre-render real 404.html with noindex, nofollow
const notFoundBody = render('/__not_found__');
let notFoundHtml = templateHtml
  .replace(
    /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/,
    `<!-- SEO:START -->
    <title>404 Page Not Found | Seth Peter Clark Music</title>
    <meta name="description" content="The requested page could not be found on Seth Peter Clark Music." />
    <meta name="robots" content="noindex, nofollow" />
    <!-- SEO:END -->`,
  )
  .replace(/\s*<!-- NOSCRIPT:START -->[\s\S]*?<!-- NOSCRIPT:END -->/, '');
notFoundHtml = injectBody(notFoundHtml, notFoundBody);
fs.writeFileSync(path.join(distPublic, '404.html'), notFoundHtml, 'utf8');

console.log(
  `Pre-rendered ${routes.length} full-HTML routes + 404.html + spa-shell.html into ${distPublic}`,
);
