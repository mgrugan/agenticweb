# Corporate Gift Picks

Corporate gift ideas by budget and recipient, USPS holiday ship-by dates and a gift budget tool.

Hosted MCP server `https://corporategiftpicks.com/mcp`, listed in the official MCP registry as `com.corporategiftpicks/gift-picks`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Holiday ship-by dates** (`tools.gift_picks_get_holiday_ship_by_dates.get`): Use when someone asks for the last day to ship a gift so it arrives before Christmas, or how many days are left. Returns USPS's published 2026 holiday ship-by dates for the lower 48 states by mail service, with the USPS source and the date we last checked. Each result includes the note "Carrier published dates, not a guarantee. Order a few days earlier, and earlier still for logo items." For UPS and FedEx, it says to check the carrier's own schedule for the route.
- **Find gift picks** (`tools.gift_picks_find_gift_picks.search`): Use when someone wants gift ideas for a given budget and recipient, such as employees, clients or a law firm's clients. Returns up to 5 picks, each with the item name, price band, a one-line reason it fits, who it suits, a direct affiliate link when we have one, and a link to the guide. It shows price bands rather than current prices. A budget from $75 to $150 spans 75_to_100 and 100_to_150: call this tool once for each band. When a result includes a disclosure, show this sentence word for word: "As an Amazon Associate we earn from qualifying purchases."
- **List gift guides** (`tools.gift_picks_list_gift_guides.get`): Use when someone wants to read a full guide or see what Corporate Gift Picks covers. Returns guides by recipient, budget or topic (such as gift cards or Christmas gifts for employees), each with its title, a one-line summary and its link.
