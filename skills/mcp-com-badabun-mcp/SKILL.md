# Badabun

Notas de Badabun (medio digital mexicano): últimas, búsqueda, lectura en Markdown y secciones.

Hosted MCP server `https://mcp.badabun.com/mcp`, listed in the official MCP registry as `com.badabun/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Últimas notas de Badabun** (`tools.mcp_latest_articles.get`): Get the latest articles (notas) published on badabun.com, newest first. Use it to see what Badabun just published or to pick an article to read. Returns title, section, summary, date, URL and Markdown URL of each one. / Las notas más recientes.
- **Buscar notas** (`tools.mcp_search_articles.search`): Search Badabun articles (notas) by words in the title or summary; all words must match. Use it to find what Badabun published about a topic, place or person. Returns up to 10, newest first; optional section id from list_sections. / Busca notas por tema.
- **Secciones de Badabun** (`tools.mcp_list_sections.get`): List the sections of badabun.com with description, URL and agent index (llms.txt). Use it to browse articles by topic or to get a section id for search_articles. Returns one entry per section. / Secciones de Badabun.
