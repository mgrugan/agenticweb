# Kubre

Compare Isapre health plans in Chile: coverage, estimated price and clinics. Read-only, public data.

Hosted MCP server `https://kubre.cl/mcp`, listed in the official MCP registry as `cl.kubre/kubre`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar un plan de Isapre** (`shopping.kubre_buscar_plan.get`): Sirve cuando la persona nombra su plan de Isapre de Chile y falta el código exacto. Busca por una parte del código o del nombre y entrega hasta 8 planes con su código, su Isapre y si todavía se vende. No entrega precios ni coberturas. No busca por clínica ni incluye planes de empresa.
