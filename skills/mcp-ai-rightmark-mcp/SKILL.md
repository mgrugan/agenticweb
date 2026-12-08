# Rightmark

Private AI training-data licensing: dataset appraisals, anonymized catalog, and Scout referrals.

Hosted MCP server `https://mcp.rightmark.ai/mcp`, listed in the official MCP registry as `ai.rightmark/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Rightmark Catalog, Benchmarks, Bounties & Workspace** (`shopping.mcp_search.search`): Use this when searching Rightmark Private Sale lots, Price Index benchmarks, Deal Tracker deals, Wanted bounties, guides, or authorized signed-in records by keyword or lot code. Returns opaque rm:* handles for fetch. Do not use when you already have an rm:* handle.
- **Get Rightmark Price Index & Public Deal Benchmarks** (`shopping.mcp_get_price_index.get`): Use this when looking up sourced AI training-data pricing rows from the Rightmark Price Index (2026-q4 or 2026-q3) or public Deal Tracker comparables with publisher, date, source link, value type, and confidence. Do not use to appraise a specific private dataset; use appraise_dataset instead.
- **List Open Public Data Requests & Active Lot Sets** (`shopping.mcp_list_public_bounties.get`): Use this when browsing open anonymized buyer data requests on Rightmark's Wanted board, sourced demand briefs, assembling themed lots, and Private Sale lot category counts. Never discloses buyer identities or confidential terms. Do not use for private Scout-only briefs.
- **Get Rightmark Onboarding Link & Checklist (Owner, Scout, or Buyer)** (`shopping.mcp_start_onboarding.get`): Use this when generating a stateless signed browser handoff URL and onboarding checklist to join Rightmark as an Owner, Scout, or Buyer on rightmark.ai. Performs zero database writes and signs no agreements inside chat. Do not use to poll an existing approval.
