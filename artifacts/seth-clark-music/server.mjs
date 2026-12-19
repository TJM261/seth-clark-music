import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const port = Number(process.env.PORT || 20645);
const publicDir = path.resolve(import.meta.dirname, 'dist', 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
};

const COMPRESSIBLE = new Set([
  '.html',
  '.js',
  '.mjs',
  '.css',
  '.json',
  '.xml',
  '.txt',
  '.svg',
]);

// Permanent 301 redirects for legacy/alias URLs so promoted links never break
const PERMANENT_REDIRECTS = {
  '/home': '/',
  '/home-v2': '/',
  '/about': '/about-me',
  '/about-seth': '/about-me',
  '/the-complete-journey': '/about-me/the-complete-journey',
  '/contact-us': '/contact',
  '/music': '/albums',
  '/discography': '/albums',
  '/promethean-conception': '/albums/promethean-conception',
  '/all-new-good-songs-for-guitar': '/albums/all-new-good-songs-for-guitar',
  '/mantis': '/albums/mantis',
  '/electronica-for-mammals': '/albums/electronica-for-mammals',
};

function setSecurityHeaders(res) {
  res.setHeader(
    'Strict-Transport-Security',
    'max-age=63072000; includeSubDomains; preload',
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader(
    'Permissions-Policy',
    'geolocation=(), microphone=(), camera=()',
  );
}

function getCacheControl(urlPath, ext) {
  if (urlPath.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (
    urlPath.startsWith('/images/') ||
    urlPath.startsWith('/media/') ||
    ext === '.woff2' ||
    ext === '.woff' ||
    ext === '.ico'
  ) {
    return 'public, max-age=604800, stale-while-revalidate=86400';
  }
  if (ext === '.html') {
    return 'public, max-age=300, must-revalidate';
  }
  return 'public, max-age=3600';
}

function sendFile(req, res, filePath, urlPath, statusCode = 200, extraHeaders = {}) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Internal Server Error');
      return;
    }

    setSecurityHeaders(res);
    res.setHeader('Content-Type', contentType);
    res.setHeader(
      'Cache-Control',
      statusCode === 404 ? 'no-store' : getCacheControl(urlPath, ext),
    );
    res.setHeader('Vary', 'Accept-Encoding');
    for (const [k, v] of Object.entries(extraHeaders)) {
      res.setHeader(k, v);
    }
    res.statusCode = statusCode;

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    if (COMPRESSIBLE.has(ext) && data.length > 1024) {
      if (acceptEncoding.includes('br')) {
        zlib.brotliCompress(data, (zErr, compressed) => {
          if (zErr) {
            res.end(data);
            return;
          }
          res.setHeader('Content-Encoding', 'br');
          res.end(compressed);
        });
        return;
      }
      if (acceptEncoding.includes('gzip')) {
        zlib.gzip(data, (zErr, compressed) => {
          if (zErr) {
            res.end(data);
            return;
          }
          res.setHeader('Content-Encoding', 'gzip');
          res.end(compressed);
        });
        return;
      }
    }

    res.end(data);
  });
}

function resolveSafePath(relPath) {
  const resolved = path.resolve(publicDir, relPath);
  if (!resolved.startsWith(publicDir + path.sep) && resolved !== publicDir) {
    return null;
  }
  return resolved;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Method Not Allowed');
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(req.url || '/', 'http://localhost');
  } catch {
    res.statusCode = 400;
    res.end('Bad Request');
    return;
  }

  const pathname = decodeURIComponent(parsedUrl.pathname);

  // Strip legacy Joomla /index.php prefix with 301 redirect
  if (pathname === '/index.php' || pathname.startsWith('/index.php/')) {
    const cleanTarget = pathname.replace(/^\/index\.php\/?/, '/') || '/';
    setSecurityHeaders(res);
    res.statusCode = 301;
    res.setHeader('Location', `${cleanTarget}${parsedUrl.search}`);
    res.end();
    return;
  }

  // Normalize trailing slashes on non-root page URLs with a 301 permanent redirect
  if (pathname.length > 1 && pathname.endsWith('/')) {
    const cleanPath = pathname.replace(/\/+$/, '');
    const targetHtml = resolveSafePath(`${cleanPath.slice(1)}.html`);
    if (
      (targetHtml && fs.existsSync(targetHtml)) ||
      PERMANENT_REDIRECTS[cleanPath.toLowerCase()]
    ) {
      setSecurityHeaders(res);
      res.statusCode = 301;
      res.setHeader('Location', `${cleanPath}${parsedUrl.search}`);
      res.end();
      return;
    }
  }

  // Permanent 301 redirects for legacy/alias paths
  const redirectTarget = PERMANENT_REDIRECTS[pathname.toLowerCase()];
  if (redirectTarget) {
    setSecurityHeaders(res);
    res.statusCode = 301;
    res.setHeader('Location', `${redirectTarget}${parsedUrl.search}`);
    res.end();
    return;
  }

  // Root homepage
  if (pathname === '/') {
    sendFile(req, res, path.join(publicDir, 'index.html'), '/', 200);
    return;
  }

  const rel = pathname.replace(/^\/+/, '');

  // 1. Exact static asset (JS, CSS, images, media, robots.txt, sitemap.xml, llms.txt)
  const exactFile = resolveSafePath(rel);
  if (exactFile && fs.existsSync(exactFile) && fs.statSync(exactFile).isFile()) {
    sendFile(req, res, exactFile, pathname, 200);
    return;
  }

  // 2. Pre-rendered page HTML (/about-me -> about-me.html, /albums/mantis -> albums/mantis.html)
  const routeHtmlFile = resolveSafePath(`${rel}.html`);
  if (
    routeHtmlFile &&
    fs.existsSync(routeHtmlFile) &&
    fs.statSync(routeHtmlFile).isFile()
  ) {
    sendFile(req, res, routeHtmlFile, pathname, 200);
    return;
  }

  // 3. Dynamic SPA routes (/go/:slug, /thank-you/:slug, /admin/*)
  if (
    pathname.startsWith('/go/') ||
    pathname.startsWith('/thank-you/') ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/')
  ) {
    const spaShell = path.join(publicDir, 'spa-shell.html');
    const fallback = fs.existsSync(spaShell)
      ? spaShell
      : path.join(publicDir, 'index.html');
    sendFile(req, res, fallback, pathname, 200, {
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    });
    return;
  }

  // 4. Real HTTP 404 Not Found (never a soft 404!)
  const acceptsHtml = String(req.headers.accept || '').includes('text/html');
  const notFoundPage = path.join(publicDir, '404.html');
  if (acceptsHtml && fs.existsSync(notFoundPage)) {
    sendFile(req, res, notFoundPage, pathname, 404);
    return;
  }

  setSecurityHeaders(res);
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end('Not Found');
});

server.listen(port, '0.0.0.0', () => {
  console.log(
    `Seth Peter Clark Music pre-rendered HTML server listening on http://0.0.0.0:${port}`,
  );
});
