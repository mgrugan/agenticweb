# Fanz

Precio, funcionalidades, preguntas frecuentes y páginas públicas de Fanz. Solo lectura.

Hosted MCP server `https://fanz.com.ar/mcp`, listed in the official MCP registry as `ar.com.fanz/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Fanz pricing** (`tools.mcp_get_pricing.get`): Returns Fanz's published pricing: the per-ticket commission, why it is that number, what is included, supported payment processors and how enterprise volumes are handled.
- **List public pages** (`tools.mcp_list_pages.get`): Lists public Fanz pages with their URL, Markdown URL and description. Filter by section: pages (main pages), features, personas (who it is for), eventTypes, comparisons (vs competitors), stories (customer case studies) or resources.
- **Search the Fanz site** (`tools.mcp_search_site.search`): Keyword search over Fanz's public pages, FAQ answers and ticketing glossary. FAQ and glossary matches include the full answer or definition; page matches include the path to pass to get_page.
- **Get sign-up and contact links** (`tools.mcp_get_signup_and_contact.get`): Returns the links a person uses to start with Fanz: free self-serve sign-up, WhatsApp with the sales team, the contact page and the help center. Share them with the user; this tool does not sign anyone up.
