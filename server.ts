import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { COPY, SERVICES, type Locale } from './src/data/site.ts';
import { buildHeadTags, buildRobotsTxt, buildSitemapXml } from './src/lib/seo.ts';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3000);

function getBaseUrl(req: express.Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && envUrl !== 'MY_APP_URL') {
    return envUrl.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host || `localhost:${port}`;
  return `${proto}://${host}`.replace(/\/+$/, '');
}

/**
 * Lightweight semantic SSR body injected before React mounts so crawlers and
 * non-JS previews see the complete language-specific H1, services, and FAQ copy.
 */
function buildSemanticFallback(locale: Locale): string {
  const c = COPY[locale];
  const serviceItems = SERVICES.map(
    (s) => `<li>${locale === 'ur' ? s.labelUr : s.labelEn}</li>`
  ).join('');
  const faqItems = c.faq.items
    .map((item) => `<dt>${item.q}</dt><dd>${item.a}</dd>`)
    .join('');

  return `<main lang="${c.htmlLang}" dir="${c.dir}" style="background:#0A1A2B;color:#FFFFFF;font-family:sans-serif;padding:48px 24px">
    <h1>${c.hero.h1Lines.join(' ')}</h1>
    <p>${c.hero.sub}</p>
    <p>${c.open24h} · +92 337 4666783 · 5.0 / 30 Google reviews</p>
    <h2>${c.scene.heading}</h2>
    <ul>${serviceItems}</ul>
    <h2>${c.faq.heading}</h2>
    <dl>${faqItems}</dl>
  </main>`;
}

function injectSsr(template: string, locale: Locale, baseUrl: string): string {
  const c = COPY[locale];
  const headTags = buildHeadTags(locale, baseUrl);
  const bodyHtml = buildSemanticFallback(locale);

  let html = template.replace(
    /<html[^>]*>/i,
    `<html lang="${c.htmlLang}" dir="${c.dir}">`
  );
  html = html.replace(/<!--SSR_HEAD-->[\s\S]*?<!--\/SSR_HEAD-->/i, headTags);
  html = html.replace('<!--SSR_BODY-->', bodyHtml);
  return html;
}

async function startServer() {
  const app = express();

  app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml').send(buildSitemapXml(getBaseUrl(req)));
  });

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(buildRobotsTxt(getBaseUrl(req)));
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      if (url.startsWith('/api/') || url.includes('.')) {
        return next();
      }
      try {
        const locale: Locale = url === '/ur' || url.startsWith('/ur/') ? 'ur' : 'en';
        let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const html = injectSsr(template, locale, getBaseUrl(req));
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

    app.use(express.static(distDir, { index: false }));

    app.get(['/', '/index.html'], (req, res) => {
      const html = injectSsr(template, 'en', getBaseUrl(req));
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(html);
    });

    app.get(['/ur', '/ur/', '/ur/index.html'], (req, res) => {
      const html = injectSsr(template, 'ur', getBaseUrl(req));
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(html);
    });

    app.get('*', (req, res) => {
      const locale: Locale =
        req.path === '/ur' || req.path.startsWith('/ur/') ? 'ur' : 'en';
      const html = injectSsr(template, locale, getBaseUrl(req));
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(html);
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
