# Plan de Palabras Clave — Ideas & Colores Multi-Servicios (`es-GT`)

- **Fecha:** 2026-12-20
- **Fuentes reales utilizadas:**
  1. Sugerencias públicas de Google Autocomplete ejecutadas con `keyword_candidates.py` (`--hl es --gl gt`, `34` candidatas, `0` fallos).
  2. Datos reales de Google Search Console (`sc-domain:ideasycoloresgt.site`, lectura `29/11/2026`).
- **Advertencia metodológica:** Ningún volumen ni dificultad ha sido inventado. Toda sugerencia sin impresiones reales en Search Console figura como `volumen: sin datos`. No se prometen posiciones ni plazos.

## Resumen en 5 líneas

1. Las **34 candidatas** de Google Autocomplete para Guatemala se concentran en **3 clústeres de alto valor**: precios y líneas **Sherwin-Williams**, **cómo pintar puertas/muebles de madera**, y **pisos de resina epóxica**.
2. **11 consultas son transaccionales** (todas incluyen `"precio"` + presentación `"galon"`/`"cubeta"` o servicio).
3. **13 consultas son informacionales** sobre preparación y pintado de puertas de madera (coherentes con las impresiones ya verificadas en Search Console en posición `1,0–6,0`).
4. **10 consultas están sin clasificar** (`colores de pintura sherwin williams guatemala`, `pintura para azulejos`, `tienda de pintura`, etc.) y apuntan directo a páginas existentes que ya tenemos creadas.
5. Prioridad #1: indexar las subpáginas existentes (`pintura`, `resinas`, `impresion`, `plomeria`, `instalaciones`) y ampliar la información de **rendimiento y factores de precio** (sin carrito e-commerce ni Schema `Product`).

## Tabla de grupos de búsqueda

| Grupo de búsqueda | Ejemplos reales | Intención | Página asignada | Evidencia | Volumen | Prioridad |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| Sherwin-Williams presentaciones y precios | `precio galon de pintura sherwin williams guatemala`, `cubeta de pintura sherwin williams precio guatemala`, `bote de pintura sherwin williams precio guatemala` | Transaccional | `/servicios/pintura-sherwin-williams` (existente, enriquecer guía de factores de precio) | Sugerencia de Google (`es-GT`) | sin datos | **1** |
| Sherwin-Williams líneas especializadas | `pintura latex sherwin williams precio guatemala`, `pintura anticorrosiva sherwin williams precio guatemala`, `pintura epoxica sherwin williams precio guatemala`, `pintura de trafico sherwin williams precio guatemala` | Transaccional | `/servicios/pintura-sherwin-williams` (existente) | Sugerencia de Google (`es-GT`) | sin datos | **2** |
| Colores y compra local Sherwin-Williams | `colores de pintura sherwin williams guatemala`, `galon de pintura sherwin williams guatemala`, `tienda de pintura sherwin williams guatemala` | Comercial / Navegacional | `/servicios/pintura-sherwin-williams` (selector de 30 tonos ya creado) | Sugerencia de Google (`es-GT`) | sin datos | **3** |
| Cómo pintar puertas de madera (preparación) | `como pintar puertas de madera`, `como pintar puertas de madera barnizadas`, `como pintar puertas de madera antiguas`, `como lijar puertas de madera para pintar`, `como pintar puertas de madera sin lijar` | Informacional | `/servicios/carpinteria` (existente, indexada) | Search Console (`pos 1,0`, `1` imp) + Sugerencia de Google | sin datos (1 imp GSC) | **4** |
| Pintura de puertas — método y producto | `como pintar puertas de madera con pistola`, `como pintar puertas de madera con brocha`, `como pintar puertas de madera en blanco`, `como se llama la pintura para pintar puertas de madera`, `pintar puertas de madera precio` | Informacional / Transaccional | `/servicios/carpinteria` (existente, indexada) | Sugerencia de Google (`es-GT`) | sin datos | **5** |
| Pintura de muebles de madera | `pintura de muebles`, `pintura de muebles de madera` | Informacional / Comercial | `/servicios/carpinteria` (existente, indexada) | Search Console (`pos 5,0–6,0`, `2` imp) | 2 imp GSC (90d) | **6** |
| Pisos de resina epóxica Guatemala | `resina epóxica para pisos guatemala precio`, `pisos resina epoxica guatemala`, `resina epoxica guatemala para pisos` | Transaccional / Comercial | `/servicios/resinas` (existente — **pendiente indexar**) | Sugerencia de Google (`es-GT`) | sin datos | **7** |
| Marca y variaciones | `ideas y colores`, `ideas y soluciones`, `pintura ideas` | Marca / Mixta | `/` (existente, indexada) | Search Console (`pos 1,5–8,5`, `5` imp) | 5 imp GSC (90d) | **8** |
| Pintura Airless e impermeabilización | `pintura residencias guatemala`, `impermeabilizacion losas guatemala` | Comercial / Transaccional | `/servicios/pintura` (existente — **pendiente indexar**) | Semillas del negocio | sin datos | **9** |
| Divisiones complementarias | `impresión digital gran formato`, `plomería carretera a el salvador`, `tablayeso drywall guatemala` | Comercial | `/servicios/impresion`, `/servicios/plomeria`, `/servicios/instalaciones` (existentes — **pendientes indexar**) | Catálogo actual | sin datos | **10** |

## 10 prioridades para los próximos 90 días (ajustadas a 1 pieza cada 2 semanas)

1. Confirmar e impulsar indexación de `/servicios/pintura-sherwin-williams`, `/servicios/resinas` y `/servicios/pintura`.
2. Confirmar indexación de `/servicios/impresion`, `/servicios/plomeria` e `/servicios/instalaciones`.
3. Publicar **actualización/guía informativa** sobre *factores de precio de galón y cubeta Sherwin-Williams en Guatemala* (sin carrito e-commerce ni Schema `Product`, según límite del cliente) — ver brief validado.
4. Añadir bloque FAQ específico en `/servicios/carpinteria` respondiendo *"¿Cómo pintar puertas barnizadas o antiguas sin que se pele?"* y *"¿Se puede pintar una puerta de madera sin lijar?"*.
5. Añadir sección *"¿De qué depende el precio por m² de un piso de resina epóxica?"* en `/servicios/resinas`.
6. Revisar a los 28 días el CTR de `/servicios/carpinteria` tras el recorte de `<title>` a `56` caracteres.
7. Exportar CSV mensual de Google Search Console (`Consultas` y `Páginas`) y correr `compare_months.py` de `origo-seo-monthly-report`.
8. Evaluar si `pintura para azulejos` y `pintura anticorrosiva` merecen pestaña/mención técnica adicional en `/servicios/pintura-sherwin-williams`.
9. Revisar si la insignia oficial **Google Favorites** muestra el botón nativo o mantener el enlace directo en `EditorialReviewBox` y `Footer`.
10. Verificar aparición de `favicon-48x48.png` / `96x96.png` y nombre de sitio en resultados reales de Google Search.

## Verificado / Hipótesis / Preguntas abiertas

- **Verificado:** Las `34` sugerencias provienen en vivo de Google Autocomplete (`es-GT`, `0` errores); las `8` consultas de marca/carpintería provienen de Search Console (`29/11/2026`).
- **Hipótesis:** Responder de forma clara *qué determina el precio* (presentación 1 gal vs 5 gal, acabado mate/satinado/elastomérico, base y preparación) puede atraer búsquedas transaccionales de cotización sin convertir el sitio en tienda e-commerce.
- **Preguntas abiertas:** ¿Qué líneas de Sherwin-Williams desea priorizar el cliente (SuperPaint, Duration, A-100, Loxon, Kem-Kromik, tráfico, epóxica)? ¿Desea publicar guías en `/servicios/*` o crear una sección `/guias/*`?

## Qué NO se pudo medir

- Volúmenes mensuales exactos de búsqueda y dificultad SEO (`KD`).
- Participación de clics por consulta en las 5 subpáginas todavía no indexadas.

## Siguiente paso

Revisar y aprobar el brief [brief-pintura-sherwin-williams-precios-guatemala.md](./brief-pintura-sherwin-williams-precios-guatemala.md) antes de redactar el borrador.
