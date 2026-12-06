# Badabun

Notas de Badabun (medio digital mexicano): últimas, búsqueda, lectura en Markdown y secciones.

Hosted MCP server `https://mcp.badabun.com/mcp`, listed in the official MCP registry as `com.badabun/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Últimas notas de Badabun** (`tools.mcp_latest_articles.get`): Latest articles (notas) published on badabun.com, newest first: title, section, summary, date, URL and Markdown URL. / Las notas más recientes.
- **Buscar notas** (`tools.mcp_search_articles.search`): Search Badabun articles (notas) by words in the title or summary (all must match). Up to 10, newest first; optional section id from list_sections. / Busca notas por tema.
- **Secciones de Badabun** (`tools.mcp_list_sections.get`): List the site sections with description, URL and agent index (llms.txt). / Secciones de Badabun.
