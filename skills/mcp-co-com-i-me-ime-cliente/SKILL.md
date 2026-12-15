# I-ME · Equipos biomédicos

Search the I-ME medical equipment catalog (Colombia), get datasheets and request quotes.

Hosted MCP server `https://nnfbucwiasuggyfoyydo.supabase.co/functions/v1/mcp-cliente`, listed in the official MCP registry as `co.com.i-me/ime-cliente`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List catalog** (`shopping.ime_cliente_v1_client_list_catalog.get`): List active I-ME medical equipment catalog products (read-only, no registration). Paginate with offset/next_offset.
- **Search catalog** (`shopping.ime_cliente_v1_client_search_catalog.search`): Full-text search over the active I-ME catalog (read-only, no registration).
