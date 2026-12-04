# LenDb.ai

Find US mortgage loan officers for a borrower's situation and place. Free, lender-neutral, sourced.

Hosted MCP server `https://lendb.ai/mcp`, listed in the official MCP registry as `ai.lendb/lendb`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List mortgage specialties** (`places.lendb_list_specialties.get`): Use this when you need the mortgage situations LenDb can match on. Returns every specialty with its slug, category (property type, loan program or borrower situation), label, one-line description and canonical_url: for example FHA, VA, USDA, jumbo, DSCR, bank statement, ITIN, self-employed, first-time buyer, non-warrantable condo, multi-family 2-4 units and reverse mortgage. Also returns the supported languages as ISO 639-1 codes with names.
