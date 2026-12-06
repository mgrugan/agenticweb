# Allá Contigo

Guías y herramientas para trámites en México desde EE.UU.: predial, escrituras, AFORE, actas.

Hosted MCP server `https://allacontigo.com/mcp`, listed in the official MCP registry as `com.allacontigo/allacontigo`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Allá Contigo** (`tools.allacontigo_search.search`): Search public pages on allacontigo.com. Spanish queries work best, for example 'predial', 'acta apostillada', 'AFORE', 'doble nacionalidad' or 'pensión bienestar'. Returns titles, URLs and the best-matching passage. Use fetch to read a result.
- **List Allá Contigo pages** (`tools.allacontigo_list_pages.get`): List every public page on allacontigo.com with its title and one-line description.
