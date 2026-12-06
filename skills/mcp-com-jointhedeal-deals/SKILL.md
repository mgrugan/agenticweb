# JoinTheDeal

Search Southern California home deals and group buys. Read-only, no login.

Hosted MCP server `https://jointhedeal.com/mcp`, listed in the official MCP registry as `com.jointhedeal/deals`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search deals** (`search.deals_search_deals.search`): Search JoinTheDeal: group deals sold by JoinTheDeal (with goal, joined count, deal window, payment terms), requested deals (people gathering, no price yet) and Deal Finder offers from other sellers (comparison reference only). Results come in that order. Filter by keywords, category, event, seller and price range. If nothing of JoinTheDeal matches (jtd_match=false) the response carries request_url for the user to start a request.
- **List categories and sellers** (`search.deals_list_categories.get`): Categories and sellers that currently have deals, with counts, and when the data was last updated.
- **Search requested deals** (`search.deals_search_requests.search`): Requested deals: items shoppers asked JoinTheDeal to make a group deal for. Shows how many are waiting, how many paid a refundable deposit, the deposit goal and deadline, and the stage (requested / checking = asking the seller / open / closed). No price until a deal opens. No personal data.
- **Request a group deal** (`search.deals_request_group_deal.get`): Get the link to JoinTheDeal's request form for a product the user wants, and see first whether the same item is already requested or on sale as a group deal (then the user should join that instead). This tool does not submit anything and takes no personal information: the user opens the link and fills in the form themselves. When enough people back the same item with a refundable deposit, JoinTheDeal asks the seller for a group price.
