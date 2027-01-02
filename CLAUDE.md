# Ideas & Colores Multi-Servicios — guía para Claude

Sitio web de una empresa guatemalteca de pintura y multi-servicios: https://ideasycoloresgt.site
Responde y redacta siempre en **español (Guatemala)**.

## Reglas importantes

- **Trabaja en otra rama;** no hagas push ni merge a `main` sin autorización explícita.
- **Un workflow de deploy en verde no significa que el sitio se publicó.** `deploy.yml` sube `dist/` a Hostinger solo si existen los secretos `HOSTINGER_FTP_*` en GitHub. Al 2027-01-02 no existen: el paso «Deploy Dist Artifacts» sale `skipped` y la subida es manual (`docs/DEPLOYMENT.md`, sección 3). Cuando se configuren, cada push a `main` publicará de verdad. Comprueba siempre ese paso.
- **La base de datos real está bloqueada fuera de ideasycoloresgt.site** (`src/lib/supabaseTarget.ts`): en localhost, `preview` y scripts no se lee ni se escribe en ella, aunque `.env` tenga sus credenciales. No definas `VITE_ALLOW_PRODUCTION_DB="true"` sin autorización. Si cambia el dominio o el proyecto Supabase, actualiza ese archivo.
- No leas ni muestres `.env`, claves o tokens. Usa datos ficticios en las pruebas.
- No inventes reseñas, precios, cifras, clientes ni datos SEO. No cambies textos, marca o precios si no se pidió.
- No agregues dependencias sin consultar.
- No declares algo verificado si no lo ejecutaste.

## Datos oficiales del negocio

- WhatsApp: +502 6661-7592 (`50266617592`) · Correo: gerencia@ideasycoloresgt.com (`.com`; el sitio es `.site`)
- Horario de apertura: 09:00 a.m. · Facebook: https://www.facebook.com/ideasycoloresgt
- Atiende **a domicilio, sin oficina ni sede física**: no agregues dirección a la web ni al Schema.

Si cambia alguno, búscalo en todo el repo con `git grep`: está repetido en `src/` (incluido `src/server/`), `public/api/`, `index.html`, `vite.config.ts` y `public/llms.txt`.

## Comandos

| Comando | Uso |
|---|---|
| `npm ci` | Instalar dependencias (CI usa Node 22) |
| `npm run dev` | Vite y API local en el puerto **3001** |
| `npm run lint` | Solo `tsc --noEmit`; no hay ESLint |
| `npm run test:security` | Única suite de tests (`tests/security.spec.ts`) |
| `npm run build` | Compila a `dist/` y prerenderiza las páginas de servicio |
| `npm run verify:security` / `verify:optimization` | Consultan producción y **sobrescriben** `docs/verificacion/*/REPORTE.md` |

Antes de dar por terminado un cambio de código: `lint`, `test:security` y `build`. Si es visual, revísalo también a 390 px y 1440 px.

## Arquitectura

React 19, TypeScript, Vite 6, Tailwind CSS 4 y Motion.

- **Navegación:** sin router. `src/App.tsx` interpreta la URL: secciones por hash (`#contacto`), servicios en `/servicios/<slug>` y panel en `/admin`.
- **Contenido:** `src/data/` (`content.ts` textos, `seoRoutes.ts` servicios y SEO, `sherwinData.ts`, `colorsData.ts`, `woodGuideData.ts`).
- **SEO:** `vite.config.ts` genera en el build el HTML y el JSON-LD de cada servicio a partir de `seoRoutes.ts`. La portada está en `index.html`.
- **Cotizaciones:** `QuoteForm.tsx` → `src/services/quotes.ts` → `POST /api/leads`, con copia en Supabase (`quote_requests`), que también sirve de respaldo si la API falla. En local solo se guarda en `data/` (ignorado por Git).
- **Supabase:** esquema y políticas RLS en `supabase/migrations/`.

### Cosas que se mantienen en paralelo

- **La API existe dos veces:** en local responde Node (`src/server/`) y en Hostinger responde PHP (`public/api/*.php`). Un cambio de comportamiento va en ambas.
- **Un servicio nuevo o renombrado** se toca en `seoRoutes.ts`, en las reglas de `public/.htaccess` y en `public/sitemap.xml`.
- **Un script o dominio externo nuevo** requiere ajustar la CSP de `public/.htaccess`.

## Documentación

- Guías de trabajo: `.agents/skills/*/SKILL.md` (QA responsive, brief SEO, lanzamiento). Lee la que corresponda antes de ese tipo de tarea.
- SEO vigente y pendientes: `docs/seo/origo-pack/` (el `seo-informe-*` más reciente).
- Despliegue: `docs/DEPLOYMENT.md` · Seguridad: `SECURITY.md`
- `.antigravity/` es del flujo anterior y sirve como historial: ignora sus bloqueos de chat, ramas y rutas de Windows. No lo borres: `verify:security` ejecuta `.antigravity/scripts/auditor.ts`.
