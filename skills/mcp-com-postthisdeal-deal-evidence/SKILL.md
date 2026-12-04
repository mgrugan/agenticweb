# PostThisDeal Deal Evidence

Deals with their evidence: price, conditions, eligibility, freshness and whether it was checked.

Hosted MCP server `https://postthisdeal.com/wp-json/ptd-evidence/v1/mcp`, listed in the official MCP registry as `com.postthisdeal/deal-evidence`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search deals** (`shopping.deal_evidence_search_deals.search`): Find current offers PostThisDeal tracks that match a need and budget. Results are the best of the offers PostThisDeal tracks, not every store. Each carries its freshness (confirmed, due, overdue or not independently verified), a status block with the separate facts (verification: independent|merchant|none; freshness; availability; price: matched|changed|variable|unknown; publication), conditions and unknowns. Withdrawn offers are never returned. Give memberships to leave out prices the shopper cannot get.
- **Get changes** (`shopping.deal_evidence_get_changes.get`): Offers updated, verified or withdrawn since a cursor (or a time). Each change has a category: initial (a first record — not a check), check (a completed check confirmed the price), price_check (a completed check found a different price), availability, freshness, publication (withdrawn, restored, expired), listing (an edit to the listing — stated, not checked). Pass next_cursor back as since to continue.
- **Search editor-reviewed price comparisons** (`shopping.deal_evidence_search_comparisons.search`): Published price comparisons built and reviewed by PostThisDeal editors: one exact product (model, kit, condition) compared across retailers. Only editor-approved offers are included; unreviewed AI findings never are. Each result has a stable comparison_id for get_comparison.
