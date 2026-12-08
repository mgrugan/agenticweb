# mexsaas

Software que usan los negocios en México: busca, compara y ve alternativas, con precio en pesos.

Hosted MCP server `https://www.mexsaas.com/mcp`, listed in the official MCP registry as `com.mexsaas/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar software en México** (`tools.mcp_buscar_software_mx.get`): Busca en el directorio de MexSaas el software que resuelve lo que necesita un negocio en México. Acepta texto libre en español y filtros opcionales. Devuelve productos con precio, plan gratis, soporte, país de origen y su ficha.
- **Mejores software para un tipo de negocio** (`tools.mcp_mejores_para_negocio_mx.get`): El kit de software para un tipo de negocio en México (abogados, restaurantes, tienditas…), agrupado por necesidad: facturar, cobrar, nómina, etc.
- **Mejores software para una necesidad** (`tools.mcp_mejores_para_tarea_mx.get`): Ranking de software para una necesidad concreta (facturar, cobrar, nómina, punto de venta…), opcionalmente solo lo que le sirve a un tipo de negocio.
- **Ranking de MexSaas** (`tools.mcp_ranking_mx.get`): Ranking orgánico de MexSaas (uso real; nadie paga por su lugar), general o de una categoría, del mes, del año o histórico.
- **Categorías, negocios y necesidades** (`tools.mcp_categorias_mx.get`): Lista las categorías del directorio (con cuántos productos tiene cada una), los tipos de negocio y las necesidades que aceptan los filtros de las demás herramientas.
