import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';
import zlib from 'zlib';
import { SEO_SERVICE_ROUTES } from './src/data/seoRoutes';

// LINT.IfChange(aistudio_media_plugin)
function aistudioMediaPlugin(): Plugin {
  return {
    name: 'vite-plugin-aistudio-media',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/assets/aistudio/')) {
          const rawPath = req.url.split('?')[0].split('#')[0];
          try {
            const decodedPath = decodeURIComponent(rawPath);
            const relativePath = decodedPath.replace(/^\//, '');
            const aistudioDir = path.resolve(
              __dirname,
              'public',
              'assets',
              'aistudio',
            );
            const filePath = path.resolve(__dirname, 'public', relativePath);
            if (
              filePath.startsWith(aistudioDir + path.sep) &&
              fs.existsSync(filePath) &&
              fs.statSync(filePath).isFile()
            ) {
              const ext = path.extname(filePath).toLowerCase();
              const mimeMap: Record<string, string> = {
                '.jpg': 'image/jpeg',
                '.jpeg': 'image/jpeg',
                '.png': 'image/png',
                '.gif': 'image/gif',
                '.webp': 'image/webp',
                '.svg': 'image/svg+xml',
                '.bmp': 'image/bmp',
                '.ico': 'image/x-icon',
                '.mp4': 'video/mp4',
                '.webm': 'video/webm',
                '.ogv': 'video/ogg',
                '.mp3': 'audio/mpeg',
                '.wav': 'audio/wav',
                '.ogg': 'audio/ogg',
                '.pdf': 'application/pdf',
              };
              res.setHeader(
                'Content-Type',
                mimeMap[ext] || 'application/octet-stream',
              );
              res.setHeader('Cache-Control', 'no-cache');
              fs.createReadStream(filePath).pipe(res);
              return;
            }
          } catch {
            // Fall through if URI decoding or file access fails
          }
        }
        next();
      });
    },
  };
}

function apiBackendPlugin(): Plugin {
  return {
    name: 'vite-plugin-api-backend',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const rawUrl = (req.url?.split('?')[0] || '').replace(/\/+$/, '') || '/';
        try {
          if (rawUrl === '/api/leads') {
            const { handleLeadsRequest } = await import('./src/server/handlers/leadsHandler');
            await handleLeadsRequest(req, res);
            return;
          }
          if (rawUrl === '/api/health') {
            const { handleHealthRequest } = await import('./src/server/handlers/healthHandler');
            await handleHealthRequest(req, res);
            return;
          }
          if (rawUrl === '/api/catalog') {
            const { handleCatalogRequest } = await import('./src/server/handlers/catalogHandler');
            await handleCatalogRequest(req, res);
            return;
          }
          if (rawUrl === '/api/calculate') {
            const { handleCalculateRequest } = await import('./src/server/handlers/calculateHandler');
            await handleCalculateRequest(req, res);
            return;
          }
          if (rawUrl === '/api/admin' || rawUrl.startsWith('/api/admin/')) {
            const { handleAdminRequest } = await import('./src/server/handlers/adminHandler');
            await handleAdminRequest(req, res, rawUrl);
            return;
          }
        } catch (err) {
          console.error('[API Backend Plugin Error]', err);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: 'Internal API Server Error' }));
          return;
        }
        next();
      });
    },
  };
}

/**
 * Preview Compression Middleware
 * Emula la compresión mod_deflate / mod_brotli de Hostinger Apache/LiteSpeed
 * para servir HTML, CSS y JS comprimidos en previsualizaciones locales y Lighthouse.
 */
function previewCompressionPlugin(): Plugin {
  return {
    name: 'vite-plugin-preview-compression',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next();
        const acceptEncoding = (req.headers['accept-encoding'] as string) || '';
        const rawUrl = req.url?.split('?')[0].split('#')[0] || '/';
        if (rawUrl.startsWith('/api/')) return next();
        const relPath = rawUrl === '/' ? 'index.html' : rawUrl.replace(/^\//, '');
        const filePath = path.resolve(__dirname, 'dist', relPath);

        // Only serve files that really exist (never mask 404s with index.html).
        const targetPath = filePath;

        if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
          const ext = path.extname(targetPath).toLowerCase();
          const compressible = ['.html', '.js', '.css', '.svg', '.json', '.txt', '.xml'];
          if (compressible.includes(ext)) {
            const mimeMap: Record<string, string> = {
              '.html': 'text/html; charset=utf-8',
              '.js': 'application/javascript; charset=utf-8',
              '.css': 'text/css; charset=utf-8',
              '.svg': 'image/svg+xml',
              '.json': 'application/json; charset=utf-8',
              '.txt': 'text/plain; charset=utf-8',
              '.xml': 'application/xml; charset=utf-8',
            };

            const content = fs.readFileSync(targetPath);
            res.setHeader('Content-Type', mimeMap[ext] || 'application/octet-stream');
            res.setHeader('Vary', 'Accept-Encoding');

            if (ext === '.html') {
              res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            } else {
              res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            }

            const supportsGzip = !acceptEncoding || acceptEncoding.includes('gzip') || acceptEncoding.includes('*') || acceptEncoding.includes('deflate');
            if (supportsGzip && acceptEncoding !== 'identity') {
              const compressed = zlib.gzipSync(content);
              res.setHeader('Content-Encoding', 'gzip');
              res.setHeader('Content-Length', compressed.length);
              res.end(compressed);
              return;
            }
          }
        }
        next();
      });
    },
  };
}

function inlineCriticalCssPlugin(): Plugin {
  return {
    name: 'vite-plugin-inline-critical-css',
    enforce: 'post',
    closeBundle() {
      const distIndex = path.resolve(__dirname, 'dist', 'index.html');
      if (!fs.existsSync(distIndex)) return;
      const html = fs.readFileSync(distIndex, 'utf8');
      const cssMatch = html.match(
        /<link\s+rel="stylesheet"\s+crossorigin\s+href="\/(assets\/index-[^"]+\.css)"\s*\/?>/
      );
      if (!cssMatch) return;
      const cssRel = cssMatch[1];
      const cssAbs = path.resolve(__dirname, 'dist', cssRel);
      if (!fs.existsSync(cssAbs)) return;
      const cssContent = fs.readFileSync(cssAbs, 'utf8');
      const replacement = `<style id="inlined-app-css">${cssContent}</style><noscript><link rel="stylesheet" crossorigin href="/${cssRel}"></noscript>`;
      const updated = html.replace(cssMatch[0], replacement);
      fs.writeFileSync(distIndex, updated, 'utf8');
    },
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeRegexAttr(value: string): string {
  return escapeHtml(value);
}

function prerenderServiceRoutesPlugin(): Plugin {
  return {
    name: 'vite-plugin-prerender-service-routes',
    enforce: 'post',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const distIndex = path.join(distDir, 'index.html');
      if (!fs.existsSync(distIndex)) return;

      const templateHtml = fs.readFileSync(distIndex, 'utf8');
      const allRoutes = Object.values(SEO_SERVICE_ROUTES);

      for (const route of allRoutes) {
        const routeUrl = `https://ideasycoloresgt.site/servicios/${route.id}`;
        const safeTitle = escapeHtml(route.seoTitle);
        const safeDesc = escapeRegexAttr(route.metaDescription);
        const safeImgAlt = escapeRegexAttr(route.imageAlt);

        const carpinteriaExtraJsonLd =
          route.id === 'carpinteria'
            ? [
                {
                  '@type': 'HowTo',
                  '@id': `${routeUrl}#howto-madera`,
                  name: 'Cómo pintar y restaurar puertas de madera y muebles con acabado profesional',
                  description:
                    'Proceso de 4 etapas con decapado, lijado escalonado, sellador aislante y pulverización HVLP/Airless de poliuretano o laca.',
                  totalTime: 'P4D',
                  step: [
                    {
                      '@type': 'HowToStep',
                      position: 1,
                      name: 'Desmontaje y decapado de barniz viejo',
                      text: 'Retiro de chapas/herrajes, protección del área y remoción completa de recubrimientos oxidados.',
                    },
                    {
                      '@type': 'HowToStep',
                      position: 2,
                      name: 'Lijado progresivo (80 a 220) y resane',
                      text: 'Desbaste mecánico hasta abrir el poro sano y nivelación de uniones con masilla elástica.',
                    },
                    {
                      '@type': 'HowToStep',
                      position: 3,
                      name: 'Preservante y fondo sellador catalizado',
                      text: 'Entonado o bloqueo de taninos más sellado hermético en caras y cantos.',
                    },
                    {
                      '@type': 'HowToStep',
                      position: 4,
                      name: 'Aplicación HVLP/Airless (poliuretano, laca o barniz marino UV)',
                      text: 'Pulverización uniforme sin marcas de brocha y curado controlado en 2 a 5 días hábiles.',
                    },
                  ],
                },
              ]
            : route.id === 'pintura-sherwin-williams'
            ? [
                {
                  '@type': 'HowTo',
                  '@id': `${routeUrl}#howto-pedido-sw`,
                  name: 'Cómo pedir y cotizar pintura Sherwin-Williams a domicilio en Guatemala',
                  description:
                    'Proceso de 4 pasos para recibir asesoría técnica, entonado por código y entrega en ruta de galones o cubetas Sherwin-Williams.',
                  totalTime: 'PT24H',
                  step: [
                    {
                      '@type': 'HowToStep',
                      position: 1,
                      name: 'Comparte tu código de color, línea o metraje',
                      text: 'Indica por WhatsApp +502 6661-7592 o formulario el código SW, superficie (interior, fachada, madera o metal) y zona.',
                    },
                    {
                      '@type': 'HowToStep',
                      position: 2,
                      name: 'Validación técnica de base y rendimiento',
                      text: 'Confirmamos sellador recomendado, cantidad exacta de galones o cubetas de 5 galones y cotización formal.',
                    },
                    {
                      '@type': 'HowToStep',
                      position: 3,
                      name: 'Preparación de tono y programación de ruta',
                      text: 'Gestionamos producto original sellado con igualación precisa y coordinamos horario de entrega.',
                    },
                    {
                      '@type': 'HowToStep',
                      position: 4,
                      name: 'Entrega a domicilio con POS y Factura FEL SAT',
                      text: 'Recibe en Carretera a El Salvador o Ciudad de Guatemala (solo pintura o con aplicación profesional Airless).',
                    },
                  ],
                },
              ]
            : [];

        const routeJsonLd = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              '@id': `${routeUrl}#service`,
              serviceType: route.name,
              name: route.h1,
              description: route.directAnswer,
              url: routeUrl,
              image: route.imageUrl,
              provider: {
                '@type': 'HomeAndConstructionBusiness',
                '@id': 'https://ideasycoloresgt.site/#localbusiness',
                name: 'Ideas & Colores Multi-Servicios',
                alternateName: 'Ideas Y Colores Guatemala',
                url: 'https://ideasycoloresgt.site/',
                telephone: '+50266617592',
                priceRange: '$$',
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Fraijanes',
                  addressRegion: 'Guatemala',
                  addressCountry: 'GT',
                },
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: '5.0',
                  reviewCount: '1',
                  bestRating: '5',
                },
              },
              areaServed: [
                { '@type': 'City', name: 'Ciudad de Guatemala (Zonas 9, 10, 11, 13, 14, 15, 16 y 18)' },
                { '@type': 'AdministrativeArea', name: 'Carretera a El Salvador' },
                { '@type': 'AdministrativeArea', name: 'Fraijanes' },
                { '@type': 'City', name: 'Antigua Guatemala' },
                { '@type': 'AdministrativeArea', name: 'Santa Catarina Pinula' },
                { '@type': 'AdministrativeArea', name: 'San José Pinula' },
                { '@type': 'City', name: 'Mixco' },
                { '@type': 'City', name: 'Villa Nueva' },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: route.name,
                itemListElement: route.technicalHighlights.map((hl) => ({
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: hl.title,
                    description: hl.desc,
                  },
                })),
              },
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${routeUrl}#breadcrumbs`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://ideasycoloresgt.site/' },
                { '@type': 'ListItem', position: 2, name: route.shortTitle, item: routeUrl },
              ],
            },
            {
              '@type': 'FAQPage',
              '@id': `${routeUrl}#faq`,
              mainEntity: route.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.a,
                },
              })),
            },
            ...carpinteriaExtraJsonLd,
          ],
        };

        const serializedJsonLd = JSON.stringify(routeJsonLd).replace(/</g, '\\u003c');

        const relatedLinksHtml = route.relatedIds
          .map((relId) => {
            const rel = SEO_SERVICE_ROUTES[relId];
            return `<li><a href="/servicios/${rel.id}" style="color: #38bdf8; text-decoration: none; font-weight: 600;">${escapeHtml(rel.name)}</a></li>`;
          })
          .join('\n            ');

        const highlightsHtml = route.technicalHighlights
          .map(
            (hl) =>
              `<li style="margin-bottom: 10px;"><strong style="color: #ffffff;">${escapeHtml(hl.title)}:</strong> <span style="color: #cbd5e1;">${escapeHtml(hl.desc)}</span></li>`
          )
          .join('\n              ');

        const faqsHtml = route.faqs
          .map(
            (faq) =>
              `<div style="margin-bottom: 12px;"><h3 style="font-size: 1rem; color: #ffffff; margin: 0 0 4px 0;">${escapeHtml(faq.q)}</h3><p style="font-size: 0.9rem; color: #cbd5e1; margin: 0; line-height: 1.55;">${escapeHtml(faq.a)}</p></div>`
          )
          .join('\n              ');

        const carpinteriaSsrGuide =
          route.id === 'carpinteria'
            ? `
          <section id="guia-acabados-madera" style="padding: 16px; border-radius: 10px; background: #151D30; border: 1px solid #27324D; max-width: 780px; margin: 0 0 24px 0;">
            <h2 style="font-size: 1.2rem; color: #ffffff; margin: 0 0 10px 0;">Guía de Acabados y Tiempos: Poliuretano, Laca y Barniz Marino UV</h2>
            <ul style="padding-left: 18px; margin: 0; color: #cbd5e1; font-size: 0.9rem; line-height: 1.55;">
              <li><strong style="color: #ffffff;">Poliuretano Catalizado (2K):</strong> Para puertas principales y mesas; alta dureza contra rayones/agua; entrega en 3 a 4 días hábiles; vida útil 4 a 6 años.</li>
              <li><strong style="color: #ffffff;">Laca Catalizada HVLP/Airless:</strong> Para muebles, cocinas y clósets en color sólido liso sin marcas de brocha; entrega en 2 a 5 días hábiles.</li>
              <li><strong style="color: #ffffff;">Barniz Marino / Lasure con Filtro UV:</strong> Para pérgolas exteriores y decks al sol/lluvia con preservante anti-hongos; entrega en 2 a 3 días hábiles.</li>
            </ul>
          </section>`
            : route.id === 'pintura-sherwin-williams'
            ? `
          <section id="guia-lineas-sherwin-williams" style="padding: 16px; border-radius: 10px; background: #151D30; border: 1px solid #27324D; max-width: 780px; margin: 0 0 24px 0;">
            <h2 style="font-size: 1.2rem; color: #ffffff; margin: 0 0 10px 0;">Líneas Sherwin-Williams con Suministro y Entrega a Domicilio</h2>
            <ul style="padding-left: 18px; margin: 0; color: #cbd5e1; font-size: 0.9rem; line-height: 1.55;">
              <li><strong style="color: #ffffff;">Interiores Lavables y Bajo Olor:</strong> SuperPaint Interior, Duration Home, ProMar 200/400 Zero VOC y Excello en galón y cubeta de 5 galones.</li>
              <li><strong style="color: #ffffff;">Fachadas Exteriores e Intemperie:</strong> A-100 100% Acrílica, SuperPaint Exterior y recubrimientos elastoméricos Loxon XP resistentes a radiación UV y lluvia.</li>
              <li><strong style="color: #ffffff;">Selladores, Maderas e Industria:</strong> Loxon Conditioner/Primer, Kem-Kromik anticorrosivo, línea madera Sher-Wood y epóxicos Macropoxy.</li>
              <li><strong style="color: #ffffff;">Modalidades:</strong> Solo suministro de pintura puesta en obra con cobro POS/transferencia y Factura FEL SAT, o proyecto llave en mano con aplicación Airless.</li>
              <li><strong style="color: #ffffff;">Qué define el precio (galón vs. cubeta):</strong> Línea y lavabilidad, base/tono entonado, acabado (mate/satinado/semibrillante), estado del muro y necesidad de sellador. Cotización personalizada sin carrito en línea.</li>
            </ul>
          </section>`
            : '';

        const ssrBody = `
      <div style="min-height: 100vh; background-color: #090E19; color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; display: flex; flex-direction: column;">
        <header style="height: 64px; display: flex; align-items: center; justify-content: space-between; padding: 0 16px; border-bottom: 1px solid rgba(255,255,255,0.12); max-width: 1280px; margin: 0 auto; width: 100%; box-sizing: border-box;">
          <a href="/" style="display: inline-flex; align-items: center; text-decoration: none;">
            <img src="/logo-white-1x-v3.webp" srcset="/logo-white-1x-v3.webp 96w, /logo-white-154-v3.webp 154w, /logo-white-2x-v3.webp 192w" sizes="(max-width: 639px) 88px, 96px" alt="Ideas &amp; Colores Multi-Servicios Guatemala" width="96" height="48" decoding="sync" style="height: 44px; width: auto; aspect-ratio: 2 / 1; object-fit: contain;" />
          </a>
          <a href="/#cotizar" style="padding: 8px 14px; background-color: #FF5C00; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 12px; font-weight: 700;">Cotizar</a>
        </header>
        <main style="padding: 36px 16px; max-width: 1280px; margin: 0 auto; width: 100%; box-sizing: border-box;">
          <nav aria-label="Breadcrumb" style="font-size: 12px; color: #cbd5e1; margin-bottom: 16px;">
            <a href="/" style="color: #38bdf8; text-decoration: none;">Inicio</a> / <span>Servicios</span> / <span>${escapeHtml(route.name)}</span>
          </nav>
          <h1 style="font-size: clamp(2rem, 4.5vw, 3.375rem); font-weight: 900; color: #ffffff; line-height: 1.06; margin: 0 0 16px 0; letter-spacing: -0.04em;">
            ${escapeHtml(route.h1)}<span style="color: #FF5C00;">.</span>
          </h1>
          <p style="font-size: 1.05rem; color: #e2e8f0; max-width: 780px; line-height: 1.6; margin: 0 0 20px 0;">
            ${escapeHtml(route.heroSubtitle)}
          </p>
          <section style="padding: 16px; border-radius: 10px; background: #151D30; border: 1px solid #27324D; max-width: 780px; margin: 0 0 24px 0;">
            <h2 style="font-size: 1.05rem; color: #ffffff; margin: 0 0 8px 0;">${escapeHtml(route.primaryQuestion)}</h2>
            <p style="font-size: 0.95rem; color: #e2e8f0; line-height: 1.6; margin: 0 0 8px 0;">${escapeHtml(route.directAnswer)}</p>
            <p style="font-size: 0.85rem; color: #cbd5e1; margin: 0;"><strong>Público ideal:</strong> ${escapeHtml(route.targetAudience)}</p>
          </section>${carpinteriaSsrGuide}
          <section style="max-width: 780px; margin: 0 0 24px 0;">
            <h2 style="font-size: 1.25rem; color: #ffffff; margin: 0 0 10px 0;">Alcance Técnico y Garantía</h2>
            <ul style="padding-left: 18px; margin: 0;">
              ${highlightsHtml}
            </ul>
          </section>
          <section style="max-width: 780px; margin: 0 0 24px 0;">
            <h2 style="font-size: 1.25rem; color: #ffffff; margin: 0 0 10px 0;">Preguntas Frecuentes — ${escapeHtml(route.shortTitle)}</h2>
            ${faqsHtml}
          </section>
          <nav aria-label="Servicios complementarios" style="margin: 0 0 20px 0;">
            <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 12px; font-size: 0.85rem;">
              ${relatedLinksHtml}
            </ul>
          </nav>
          <p style="font-size: 0.8rem; color: #cbd5e1; margin: 0;">
            Carretera a El Salvador Km 21.5, Fraijanes, Ciudad de Guatemala | Tel/WhatsApp: +502 6661-7592 | Factura FEL SAT | Visita técnica sin costo
          </p>
        </main>
      </div>`;

        let pageHtml = templateHtml;

        pageHtml = pageHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${safeDesc}" />`
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${routeUrl}" />`
          )
          .replace(
            /<link\s+rel="alternate"\s+hreflang="es-GT"\s+href="[^"]*"\s*\/?>/,
            `<link rel="alternate" hreflang="es-GT" href="${routeUrl}" />`
          )
          .replace(
            /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/,
            `<link rel="alternate" hreflang="x-default" href="${routeUrl}" />`
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${routeUrl}" />`
          )
          .replace(
            /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:image" content="${route.imageUrl}" />`
          )
          .replace(
            /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:image:secure_url" content="${route.imageUrl}" />`
          )
          .replace(
            /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:image:type" content="image/webp" />`
          )
          .replace(
            /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:image:width" content="1264" />`
          )
          .replace(
            /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:image:height" content="848" />`
          )
          .replace(
            /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:image:alt" content="${safeImgAlt}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/,
            `<meta name="twitter:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:image" content="${route.imageUrl}" />`
          )
          .replace(
            /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:image:alt" content="${safeImgAlt}" />`
          )
          .replace(
            /<link\s+rel="preload"\s+as="image"\s+href="\/hero-interior-sala-mobile-v2\.webp"[\s\S]*?\/>/,
            `<link rel="preload" as="image" href="/${route.imagePath}" type="image/webp" fetchpriority="high" />`
          )
          .replace(
            /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
            `<script type="application/ld+json">${serializedJsonLd}</script>`
          )
          .replace(
            /<!--ssr-root-start-->[\s\S]*?<!--ssr-root-end-->/,
            `<!--ssr-root-start-->${ssrBody}\n    <!--ssr-root-end-->`
          );

        const targetDir = path.join(distDir, 'servicios', route.id);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf8');
      }
    },
  };
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      aistudioMediaPlugin(),
      apiBackendPlugin(),
      previewCompressionPlugin(),
      inlineCriticalCssPlugin(),
      prerenderServiceRoutesPlugin(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    esbuild: {
      legalComments: 'none',
      drop: process.env.NODE_ENV === 'production' ? ['debugger'] : [],
    },
    build: {
      target: 'es2022',
      cssMinify: 'esbuild',
      modulePreload: {
        polyfill: false,
      },
      reportCompressedSize: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (
                id.includes('/react/') ||
                id.includes('/react-dom/') ||
                id.includes('/scheduler/') ||
                id.includes('\\react\\') ||
                id.includes('\\react-dom\\') ||
                id.includes('\\scheduler\\')
              ) {
                return 'vendor-react';
              }
              if (id.includes('motion') || id.includes('framer-motion')) {
                return 'vendor-motion';
              }
              if (id.includes('gsap') || id.includes('@gsap')) {
                return 'vendor-gsap';
              }
              if (id.includes('lucide-react')) {
                return 'vendor-icons';
              }
              if (id.includes('ogl')) {
                return 'vendor-webgl';
              }
              if (id.includes('@supabase')) {
                return 'vendor-supabase';
              }
            }
          },
        },
      },
      chunkSizeWarningLimit: 600,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {
        ignored: ['**/*.zip', '**/dist/**', '**/*.bak', '**/node_modules/**'],
      },
    },
  };
});
