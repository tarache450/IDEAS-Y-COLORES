# Informe Mensual SEO — Diciembre 2026 (`Ideas & Colores Multi-Servicios`)

- **Fecha del informe:** 2026-12-26
- **Fuentes reales:** Google Search Console (`sc-domain:ideasycoloresgt.site`, lectura `29/11/2026` vs `26/12/2026`, ventana de 3 meses), Google Analytics 4 (`G-NBKE5WJMDH`, 28d y 90d), y Perfil de Empresa de Google verificado (`jul–dic 2026`).
- **Advertencia metodológica (base pequeña `< 30` clics):** la base sigue siendo menor a `30` clics totales, por lo que las variaciones se expresan en **números absolutos** y no deben interpretarse como porcentajes estadísticamente estables.

## Resumen en 5 líneas

1. **Impresiones totales GSC (3m):** pasaron de `105` (`29/11/2026`) a **`430` (`26/12/2026`)** (`+325` impresiones en términos absolutos).
2. **Clics totales GSC (3m):** pasaron de `8` a **`11` clics** (`+3` clics; base pequeña).
3. **Funciones de IA generativa (Beta):** pasaron de `19` a **`96` impresiones** (`+77` impresiones) y apareció el **`1`er clic orgánico desde IA generativa en Guatemala**.
4. **Indexación:** subió de `2/8` páginas indexadas (`/`, `/servicios/carpinteria`) a **`4/8`** (se sumaron `/servicios/pintura` y `/servicios/pintura-sherwin-williams`).
5. **Perfil de Empresa en Google verificado:** `143` visualizaciones (`jul–dic 2026`), `1` llamada (`oct 2026`), `5.0` estrellas con `1` opinión pública real (`Rosmery Méndez`).

## Cifras comparadas (lectura en pantalla, base pequeña)

| Métrica (Search Console 3m) | 29/11/2026 | 26/12/2026 | Cambio absoluto |
| :--- | ---: | ---: | ---: |
| Clics totales | `8` | `11` | `+3` |
| Impresiones totales | `105` | `430` | `+325` |
| CTR medio | `7,6 %` | `2,6 %` | `-5,0 pts` (más impresiones en pos `7–27`) |
| Posición media | `4,5` | `6,7` | `+2,2` (por entrada de nuevas consultas SW) |
| Impresiones IA generativa | `19` | `96` | `+77` |
| Clics IA generativa | `0` | `1` | `+1` |
| Páginas indexadas | `2/8` | `4/8` | `+2` |
| Errores JSON-LD | `1` | `0` | `-1` (`Validación: Correcto`) |

## Qué se movió

- **Nuevas páginas con impresiones:** `/servicios/pintura-sherwin-williams` (`246` imp., `2` clics, `55` imp. IA) y `/servicios/pintura` (`4` imp.).
- **Nuevas consultas detectadas:** `sherwin williams carretera a el salvador` (`13` imp., pos `9,0`), `sherwin williams zona 11` (`3` imp.), `pedir pintura a domicilio` (`1` imp., pos `1,0`), consulta de contratista por 40 cubetas + Zona 18 + factura IVA (`1` imp., pos `4,0`), `airless guatemala` (`1` imp., pos `72,0`).
- **Google Analytics 4 (`28d` `28 nov–25 dic`):** `10` usuarios activos (`20` sesiones, `81` vistas, `90 %` interacción, `1` `form_start`); `90d`: `16` usuarios, `100` vistas, `1` `generate_lead`.

## Indexación

- **Indexadas (`4/8`):** `/`, `/servicios/pintura`, `/servicios/pintura-sherwin-williams`, `/servicios/carpinteria`.
- **Pendientes (`4/8`, listas en `Prueba en tiempo real`):** `/servicios/resinas`, `/servicios/impresion`, `/servicios/plomeria`, `/servicios/instalaciones`.

## Trabajo hecho en diciembre 2026

- Reparación de JSON-LD en portada (`29/11`, cerrado con `Validación: Correcto`).
- Diferenciación de `<title>` (`52–56` chars) y `<meta description>` (`141–150` chars).
- Banner simple de cookies con Google Consent Mode v2 (`14/12`).
- Bloque de revisión humana E-E-A-T y LinkedIn en portada/contactos/Schema (`14/12`).
- Suite `/origo-pack-seo`, guía de factores de precio SW, Google Favorites y favicons `48/96/192/512px` (`20/12`).
- Pantalla Shimmer GPU-composited (`20/12`).
- Aclaración 100% a domicilio sin sede presencial + corrección de tarjetas sociales y mapa regional (`21/12`).
- Alineación Schema.org con GBP verificado (`reviewCount: "1"`, sin `streetAddress`, `Antigua Guatemala`, `Zonas 11 y 18`), Consent Mode `default` en GA4 y FAQs basadas en GSC/Autocomplete (`26/12`).

## Verificado / Hipótesis / Preguntas abiertas

- **Verificado:** todas las cifras provienen de Search Console, GA4 y GBP leídos el `29/11/2026` y `26/12/2026`.
- **Hipótesis:** la indexación de `/servicios/pintura-sherwin-williams` y la reparación del JSON-LD son compatibles con el aumento de impresiones de `105` a `430` y de `19` a `96` en IA generativa, aunque en un sitio joven también influye el tiempo de descubrimiento y estacionalidad.
- **Pendiente para cierre de enero 2027:** exportar CSV mensual de Search Console para correr `compare_months.py` *(horario `09:00` y URL de Facebook `https://www.facebook.com/ideasycoloresgt` ya unificados en web, Schema y GBP)*.

## Qué NO se pudo medir

- Conversiones cerradas fuera de la web (ventas por WhatsApp/llamada).
- Tráfico o posiciones exactas de competidores.

## Plan del mes siguiente (enero 2027)

1. Solicitar indexación manual de las `4` subpáginas restantes (`resinas`, `impresion`, `plomeria`, `instalaciones`).
2. Responder la reseña de `Rosmery Méndez` en GBP y completar servicios de las `3` categorías secundarias + horario especial.
3. Vincular Search Console con GA4 y marcar `generate_lead` como evento clave.
4. Revisar en GA4 si las señales de consentimiento ya aparecen activas tras el despliegue del `26/12/2026`.
5. Generar la primera comparativa CSV con `compare_months.py` al cerrar enero 2027.
