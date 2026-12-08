# 全職奶爸 HomeDadPro PropFirm

PropFirm plans, verified prices, HDP discounts and guides with article and referral links.

Hosted MCP server `https://homedadpro.com/wp-json/hdp-public/v1/mcp`, listed in the official MCP registry as `com.homedadpro/propfirm`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **查詢方案** (`media.propfirm_search_plans.search`): Search the HomeDadPro public PropFirm catalog by market, account size, purchase-fee budget, company and supported configuration filters. Returns dated price snapshots, billing terms, eligibility, article URLs and disclosed affiliate referral URLs. CFD split-payment records distinguish initial payment from conditional total cost; stale or conflicted quotes are returned separately and excluded from budget matches. Does not place orders or provide live market quotes.
- **查詢優惠** (`media.propfirm_get_discounts.get`): Look up recorded coupon eligibility and plan-level prices in the HomeDadPro public catalog when the user asks about a specific offer or purchase configuration. Returns the applicable code, verification date, billing conditions, article URLs and affiliate referral URLs. HDP is not universally applicable; some records have no discount or are reference-only. Does not apply coupons to a cart or initiate checkout.
- **搜尋文章** (`media.propfirm_search_articles.search`): Search published HomeDadPro articles by company, topic or tutorial keyword. Returns titles, bounded excerpts, canonical article URLs, reader-facing article links, modification dates and relevant disclosed affiliate referral URLs. Useful for finding public PropFirm explanations and platform or payout tutorials. Excerpts may not contain the entire article; modification dates are not rule-verification dates. No access to drafts, private messages or user accounts.
