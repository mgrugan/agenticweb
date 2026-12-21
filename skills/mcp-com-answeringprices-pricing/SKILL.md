# AnsweringPrices.com pricing

Dated answering service prices, plans, billing terms, and comparisons at your call volume.

Hosted MCP server `https://www.answeringprices.com/mcp/`, listed in the official MCP registry as `com.answeringprices/pricing`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List answering services in the price index** (`tools.pricing_list_vendors.get`): Every answering service AnsweringPrices.com prices (live, AI and hybrid), with its entry plan, whether it publishes prices, and the date its pricing page was read. Use it to find a vendor's id. Source: AnsweringPrices.com, prices checked December 11, 2026, https://www.answeringprices.com/pricing/
- **Compare answering services at a call volume** (`tools.pricing_compare_at_volume.get`): Comparison cost of every answering service at a call volume and call length, lowest first: monthly plans, or the minimum upfront package purchase for AnswerAmerica's prepaid credits. Quote-only vendors are listed separately. Defaults: live services, 3-minute calls. AnswerAmerica and ReceptionHQ MessageExpress take messages only; Alert Communications serves law firms only. Source: AnsweringPrices.com, prices checked December 11, 2026, https://www.answeringprices.com/answering-service-cost/
- **Price range and median for a type of answering service** (`tools.pricing_category_range.get`): The range and median comparison cost of live, AI or hybrid answering services at a call volume (3-minute calls), the all-in rate per minute, the published overage range, and which narrower service sets an end of the range. AnswerAmerica's cost is the upfront prepaid purchase with credit rollover. Source: AnsweringPrices.com, prices checked December 11, 2026, https://www.answeringprices.com/answering-service-statistics/
