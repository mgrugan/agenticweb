# Kroel Graphics Docs

Lee y busca las páginas de Kroel Graphics en Markdown. Solo lectura.

Hosted MCP server `https://kroelgraphics.com/docs/mcp`, listed in the official MCP registry as `com.kroelgraphics/docs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar páginas** (`developer.docs_list_pages.get`): Lista las páginas del sitio de Kroel Graphics que se pueden leer en Markdown. Úsala primero para saber qué identificadores acepta read_page. Devuelve, por cada página, su identificador, título y URL.
- **Leer página** (`developer.docs_read_page.get`): Devuelve el contenido completo en Markdown de una página de Kroel Graphics. Úsala cuando necesites el detalle de servicios, clientes, trayectoria, contacto o privacidad. Devuelve el identificador, la URL y el texto en Markdown.
