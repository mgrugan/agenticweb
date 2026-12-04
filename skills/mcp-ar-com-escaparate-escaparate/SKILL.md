# ar.com.escaparate/escaparate

Conectá tu cuenta de Escaparate y manejá catálogo, ventas, novedades e imágenes conversando.

Hosted MCP server `https://escaparate.com.ar/mcp`, listed in the official MCP registry as `ar.com.escaparate/escaparate`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estado de la conexión con Escaparate** (`tools.escaparate_escaparate_server_info.get`): Devuelve el estado del servidor MCP de Escaparate y si la conexión está autenticada, con los permisos otorgados. Sirve para verificar que el servidor quedó bien configurado antes de usar el resto de las herramientas.
- **Buscar productos en Escaparate** (`tools.escaparate_escaparate_catalogo_buscar.get`): Busca productos publicados en el catálogo público de Escaparate, de cualquier vendedor. Sirve para encontrar algo para comprar. No hace falta tener la cuenta conectada. Se pagina.
- **Listar categorías** (`tools.escaparate_escaparate_categorias_listar.get`): Devuelve las categorías de Escaparate con su identificador. Sin parámetros devuelve las categorías principales, que NO sirven para publicar: para publicar hace falta una subcategoría, que se pide pasando el identificador de la categoría principal.
