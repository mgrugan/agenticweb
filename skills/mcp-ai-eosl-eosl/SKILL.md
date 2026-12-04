# EOSL.ai — Hardware End-of-Life Database

Hardware end-of-life dates by part number, each linked to the vendor's own bulletin.

Hosted MCP server `https://eosl.ai/mcp`, listed in the official MCP registry as `ai.eosl/eosl`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search product families** (`tools.eosl_search_models.search`): Search tracked product families by vendor, product line, or series name (case-insensitive substring, e.g. "nexus 9300"). Read-only. Returns up to 10 families with status, EOSL window, and page URL. Use this for discovery when you have a name; for an exact part number use lookup_part, and use get_family with a returned slug for the full record.
- **List tracked vendors** (`tools.eosl_list_vendors.get`): List all vendors tracked by EOSL.ai with family counts and vendor page URLs. Read-only, no parameters. Use this first to check whether a vendor is covered at all; for specific models use search_models, for a part number use lookup_part.
- **Search the database** (`tools.eosl_search.search`): Search EOSL.ai for a hardware model, product line, vendor or part number. Read-only. Returns up to 10 matching product records as {results: [{id, title, url}]}; pass an id to fetch for the full dated record. A part number returns the product family that holds it. This is the standard search half of the search/fetch pair; an agent that can choose tools gets more direct answers from lookup_part (one part number) and bulk_check (a list).
