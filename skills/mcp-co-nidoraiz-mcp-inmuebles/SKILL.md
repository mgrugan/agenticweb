# Nido Raíz — Inmuebles en Colombia

Busca inmuebles de NidoRaíz en Colombia, consulta fichas y solicita visitas con autorización.

Hosted MCP server `https://mcp.nidoraiz.co/`, listed in the official MCP registry as `co.nidoraiz.mcp/inmuebles`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar inmuebles en Colombia** (`tools.inmuebles_buscar_inmuebles.get`): Busca vivienda en venta o arriendo publicada por inmobiliarias colombianas: apartamentos, casas, fincas, lotes y locales. Los límites de precio son en COP y excluyen otras monedas o moneda desconocida, sin convertir divisas. Con negocio rent limita el canon mensual; sin negocio compara el campo de precio y no restringe la operación. Devuelve el total real de coincidencias y la URL de cada ficha.
- **Proyectos de vivienda nueva** (`tools.inmuebles_listar_proyectos.get`): Lista proyectos de obra nueva publicados en el marketplace, con sus tipologías y precios desde. Para vivienda sobre planos o en construcción, no usada.
