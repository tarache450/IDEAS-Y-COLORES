# Plan de Palabras Clave Actualizado — Ideas & Colores Multi-Servicios (`es-GT`)

- **Fecha:** 2026-12-26
- **Fuentes reales:**
  1. Google Search Console (`sc-domain:ideasycoloresgt.site`, `29` consultas reales, `430` impresiones, `96` impresiones IA generativa).
  2. Google Autocomplete (`keyword_candidates.py --hl es --gl gt`: `34` candidatas previas + `42` nuevas = **`76` candidatas**, excluyendo nombres de pintores artísticos famosos detectados en `"pintor guatemala"`).
- **Sin datos inventados:** toda búsqueda sin cifra en Search Console figura como `volumen: sin datos`.

## Resumen en 5 líneas

1. El clúster con mayor tracción real verificada es **Sherwin-Williams a domicilio en Guatemala** (`246` impresiones en GSC, `55` en IA generativa, `2` clics).
2. Aparece una demanda concreta de **contratistas y pedidos por volumen** (40 cubetas de 5 galones + Zona 18 + factura con IVA) y búsquedas por zona (**Carretera a El Salvador**, **Zona 11**, **Villa Nueva**).
3. El segundo clúster verificado es **carpintería / puertas y muebles de madera** (`40` impresiones en GSC, `12` en IA generativa, pos `5,7`).
4. Las nuevas sugerencias comerciales cubren **impermeabilización de techos**, **pérgolas de madera precios**, **pisos de resina epóxica precio** y **tablayeso precio / exterior**.
5. Se filtró el ruido de `pintor guatemala` (`fortuny`, `quiroa`, `valenz`, `david ordoñez`, `pintor famoso`, `curso plomeria`, `curso tablayeso`).

## Tabla priorizada por intención

| Grupo | Ejemplos reales | Intención | Página asignada | Evidencia | Volumen | Prioridad |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| Sherwin-Williams por zona | `sherwin williams carretera a el salvador` (13 imp, pos 9,0), `sherwin williams zona 11` (3 imp), `villa nueva` (1 imp) | Comercial / Local | `/servicios/pintura-sherwin-williams` (indexada) | Search Console | 17+ imp GSC (90d) | **1** |
| Pedidos por volumen y entrega | `pedir pintura a domicilio` (pos 1,0), `pintura a domicilio` (2 imp), consulta contratista 40 cubetas Zona 18 + factura IVA (pos 4,0) | Transaccional | `/servicios/pintura-sherwin-williams` (indexada — FAQ agregada hoy) | Search Console | 4+ imp GSC (90d) | **2** |
| Precios galón / cubeta SW | `cubeta de pintura sherwin williams precio guatemala`, `precio galon de pintura sherwin williams guatemala`, `colores sherwin williams guatemala` | Transaccional | `/servicios/pintura-sherwin-williams` (guía publicada) | GSC + Autocomplete | sin datos | **3** |
| Pintura Airless e impermeabilización | `airless guatemala` (pos 72,0), `empresas de impermeabilización guatemala`, `impermeabilización de techos guatemala` | Comercial | `/servicios/pintura` (indexada — reforzada hoy) | GSC + Autocomplete | 1 imp GSC (90d) | **4** |
| Puertas, muebles y pérgolas UV | `como pintar puertas de madera` (pos 1,0), `pintura de muebles de madera` (pos 6,0), `pérgolas de madera guatemala precios` | Informacional / Comercial | `/servicios/carpinteria` (indexada — FAQ agregada hoy) | GSC + Autocomplete | 3+ imp GSC (90d) | **5** |
| Pisos de resina epóxica | `resina epóxica para pisos guatemala precio`, `pisos resina epoxica guatemala` | Transaccional | `/servicios/resinas` (**pendiente indexar** — FAQ agregada hoy) | Autocomplete | sin datos | **6** |
| Tablayeso y drywall | `tablayeso guatemala precio`, `tablayeso para exterior precio guatemala` | Transaccional | `/servicios/instalaciones` (**pendiente indexar** — FAQ agregada hoy) | Autocomplete | sin datos | **7** |
| Plomería profesional | `servicios de plomeria guatemala`, `plomeria profesional guatemala` | Comercial | `/servicios/plomeria` (**pendiente indexar**) | Autocomplete | sin datos | **8** |
| Impresión digital gran formato | `impresión digital guatemala` | Comercial | `/servicios/impresion` (**pendiente indexar**) | Autocomplete | sin datos | **9** |
| Marca | `ideas y colores`, `ideas de colores`, `ideas y soluciones` | Marca | `/` (indexada, `9` clics) | Search Console | 7+ imp GSC (90d) | **10** |

## 10 prioridades para los próximos 90 días

1. Solicitar indexación manual en GSC para `/servicios/resinas`, `/servicios/impresion`, `/servicios/plomeria` y `/servicios/instalaciones`.
2. Completar el Perfil de Empresa de Google verificado (responder reseña de Rosmery Méndez, agregar servicios en las 3 categorías secundarias, crear horario especial y subir 1 publicación mensual).
3. ~~Alinear horario de atención (`08:00` vs `09:00`)~~ *(Completado: alineado a `09:00` en web y GBP).*
4. Enlazar Search Console con GA4 y marcar `generate_lead` como **evento clave**.
5. Pedir reseñas reales a clientes satisfechos usando el enlace directo del perfil verificado (`https://share.google/vjM7qEupI63HKBTNn`) para pasar de `1` opinión verificada a `5–10` orgánicas.
6. Monitorear CTR de `/servicios/pintura-sherwin-williams` (`0,8 %` con `246` impresiones) y `/servicios/carpinteria` (`0 %` con `40` impresiones) tras 28 días.
7. Preparar un brief de **guía de impermeabilización de techos y losas en Guatemala** para apoyar `airless guatemala` y `/servicios/pintura`.
8. Evaluar una guía comparativa *"¿Cuándo usar tablayeso interior, anti-humedad o exterior (durock/cemento)?"* para `/servicios/instalaciones`.
9. Revisar métricas de Google Analytics 4 tras activar `gtag('consent', 'default')` y `scroll`.
10. Comparar el mes completo de enero 2027 frente a diciembre 2026 con `compare_months.py`.
