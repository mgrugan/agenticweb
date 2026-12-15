# LenDb.ai

Find US mortgage loan officers for a borrower's situation and place. Free, lender-neutral, sourced.

Hosted MCP server `https://lendb.ai/mcp`, listed in the official MCP registry as `ai.lendb/lendb`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List mortgage specialties** (`places.lendb_list_specialties.get`): Use this when you need the mortgage situations LenDb can match on. Returns every specialty with its slug, category (property type, loan program or borrower situation), label, one-line description and canonical_url: for example FHA, VA, USDA, jumbo, DSCR, bank statement, ITIN, self-employed, first-time buyer, non-warrantable condo, multi-family 2-4 units and reverse mortgage. Also returns the supported languages as ISO 639-1 codes with names.
- **Mortgage talk on social media** (`places.lendb_get_social_heatmap.get`): Use this when someone asks what people are saying about US mortgages on social media right now, whether talk about mortgage rates, refinancing, FHA loans, VA loans, first-time buyers, down payment assistance or new construction loans is up or down, or which mortgage lenders get attention on social media. Returns the LenDb Social Heatmap, updated hourly from X, TikTok, YouTube, Reddit and Instagram: posts, engagements, creators, sentiment and week-over-week change; for one loan type also themes, the most engaged creators and fact checks of common claims; for lenders the Lender Index (a lender's
