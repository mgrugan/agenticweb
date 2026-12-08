# AIBuilder Marketplace: software pricing dossiers

Dated prices, cost traps and test results for business software. Vendors can list or claim free.

Hosted MCP server `https://api.aibuildermarketplace.com/mcp`, listed in the official MCP registry as `com.aibuildermarketplace/software-pricing`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search software products** (`shopping.software_pricing_search_products.search`): Shortlist software or find alternatives by task. Use a product name to resolve its id. Start with a short task phrase and put free-plan, entry-price and cost-trap requirements in the filters. Results include ids and review links for follow-up.
- **Get hands-on task evidence** (`shopping.software_pricing_get_task_evidence.get`): Use for hands-on observations, including tests of cancelling, exporting or switching. Use product_id and detail=true for a known product's exit test. For a task across products, search for the key task words. Filter by result (passed_in_this_test, partial_in_this_test, failed_in_this_test, not_tested, not_available_on_tested_plan, observation). Each result applies to the product as it was on run_date, on the plan stated; a later version inherits nothing.
- **Search vendor offers** (`shopping.software_pricing_search_offers.search`): Find offers by product id or name, including coupons, discounts, extra credits and longer trials. Search for coupon to find code-based offers. Rows give the offer id, benefit, source, verification and deadline when known. Use get_offer for the code and full terms. Set include_expired to look up past offers.
- **List or claim a product** (`shopping.software_pricing_how_to_list_or_claim.get`): For software vendors: how to list or claim a product on the AIBuilder Marketplace, the plans and what they cost, and, with product_id, whether that product's marketplace page is research-only or a vendor listing. Read-only: it does not submit anything. Paid plans never change our research, reviews, scores or ranking.
- **List categories** (`shopping.software_pricing_list_categories.get`): All categories with their product counts.
