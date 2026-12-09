# ConstituChat: Constitución de Venezuela

Busca y lee los 350 artículos de la Constitución de Venezuela (1999), con cita y fuente oficial.

Hosted MCP server `https://constituchat.com/mcp`, listed in the official MCP registry as `com.constituchat/constitucion`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Leer un artículo de la Constitución** (`tools.constitucion_leer_articulo.get`): Devuelve el texto oficial completo de un artículo (del 1 al 350), con su título, su ubicación, un resumen en lenguaje claro, la fecha de revisión, la cita sugerida y la fuente oficial. Úsala cuando ya sepas el número; si no, búscalo antes con buscar_articulos. Cita el texto oficial, no el resumen. Un número fuera de 1-350 devuelve un error que lo dice. Solo lectura y sin clave, con un límite de consultas por minuto (HTTP 429 con Retry-After).
