# Lightning · AI Visibility Data

AI-visibility studies for agents: how ChatGPT, Gemini and Claude answer, any region or industry.

Hosted MCP server `https://api.lightningeo.com/mcp`, listed in the official MCP registry as `com.lightningeo/ai-visibility-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar estudios de visibilidad IA** (`data.ai_visibility_data_listar_estudios.get`): Lista los estudios disponibles (gratis): industria, país, fecha, cantidad de respuestas y hallazgos, y precio. Usala para ver qué datos de visibilidad IA de Argentina y el Cono Sur hay (banca, cosmética, seguros, farma y laboratorios, dermatología, reumatología, turismo, hotelería, running). / Lists available AI-visibility studies (free).
- **Buscar estudios** (`data.ai_visibility_data_buscar_estudios.get`): Busca estudios por industria, tema, producto, marca o país (gratis). Ej.: 'seguros de auto', 'protector solar', 'hoteles Córdoba', 'dermatitis'. / Search studies by industry, topic, brand or country (free).
- **Ver ficha de un estudio** (`data.ai_visibility_data_ver_ficha.get`): Ficha gratis de un estudio: metodología, muestra, modelos usados, dimensiones del universo de preguntas, índice de análisis y de hallazgos, y ejemplos de preguntas y respuestas. No incluye los números de los análisis ni los hallazgos. / Free study sheet.
- **Ver métricas Lightning** (`data.ai_visibility_data_ver_metricas.get`): Definiciones de las métricas Lightning (Protagonismo IA, mención, orden, Top1, citación, HHI, variabilidad, supervivencia, tono). Gratis. / Metric definitions.
- **Cómo comprar un estudio** (`data.ai_visibility_data_como_comprar.get`): Explica cómo comprar un estudio (precio, redes, wallet de cobro, pasos con x402 por HTTP o por MCP). Gratis. / How to buy.
- **Search Lightning studies** (`data.ai_visibility_data_search.search`): Searches Lightning's AI-visibility studies (how ChatGPT, Gemini and Claude answer people and agents: brands recommended, order, arguments, sources) by industry, topic, brand or country. Returns ids to use with fetch. Free and read-only. Also finds 'metricas' (metric definitions) and 'como-comprar' (how to buy). / Busca estudios por industria, tema, marca o país.
