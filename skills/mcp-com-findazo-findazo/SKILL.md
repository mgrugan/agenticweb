# Findazo

AliExpress gift ideas with prices by country and measured shipping times (Findazo Index).

Hosted MCP server `https://mcp.findazo.com/mcp`, listed in the official MCP registry as `com.findazo/findazo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ideas de regalo de AliExpress con precio por país** (`search.findazo_ideas_regalo.get`): Productos de AliExpress de las guías de regalo de Findazo, elegidos con datos (valoración de 4,6 o más y al menos 300 ventas en 180 días), con su precio en el país indicado y la fecha de consulta. Devuelve enlaces a las páginas de Findazo.
- **Plazo y coste de envío de AliExpress por país** (`search.findazo_envio_aliexpress.get`): Plazo de entrega mediano, porcentaje con envío gratis y coste mediano que indicaba AliExpress para una muestra de productos medidos por Findazo con la API de AliExpress (Índice Findazo, datos mensuales). Son estimaciones de AliExpress, no entregas medidas.
