# TradeGraph

An export sales team for consumer brands, inside your AI: markets, buyers, emails and pricing.

Hosted MCP server `https://tradegraph.rinda.ai/mcp`, listed in the official MCP registry as `ai.rinda.tradegraph/tradegraph`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a product's HS code** (`tools.tradegraph_find_item.search`): Resolve a product description (any of 10 languages, e.g. 'vegan sunscreen', '컵라면', 'kimchi', 'キムチ', '3304') to one of the 35 HS4 items TradeGraph covers, or to the usual HS4 code of ~60 other common consumer products (kimchi 2005, shampoo 3305, candy 1704, ginseng roots 1211, ginseng extract 1302…) that gtm_plan and market_scan take with live UN Comtrade data. Ingredient words alone (ginseng, vitamin, collagen) do not decide the item: 'ginseng cream' is cosmetics 3304, 'ginseng shampoo' hair care 3305. For ginseng the answer adds hs_by_form (roots, extract, mixed preparations, drinks); for ele
- **Who replies: country × buyer type** (`tools.tradegraph_buyer_targets.get`): Reply rates of country × buyer type (importer, distributor, wholesaler, retailer, brand, manufacturer, clinic) from 2.2M real export emails, shrunk toward the average so small samples do not mislead, ranked by the low end of the 90% interval. 'proven' = beats the average even with bad luck; 'promising' = too few contacts to be sure but could reach 2× average.
- **How many emails, when, and what replies say** (`tools.tradegraph_outreach_playbook.get`): Measured from 2.2M real export emails: replies per 10,000 emails at each follow-up step, the recommended number of emails, how many days to wait before the next one (follow_up_after_days), when replies arrive, what replies say (interest, questions, meeting requests…), and the funnel per 10,000 emails. Use to set a sequence's length and timing.
