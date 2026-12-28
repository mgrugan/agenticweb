# AEY Mobile — travel eSIM

Travel eSIM for 180 destinations: pick a plan for a trip, check a phone, prices in euros, help.

Hosted MCP server `https://aey-mobile.com/mcp/`, listed in the official MCP registry as `com.aey-mobile/esim`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search eSIM destinations** (`travel.esim_search_esim_destinations.search`): Search AEY Mobile travel eSIM destinations (180 destinations, plus regional eSIMs). Returns each match with its starting price in euros, its number of data plans and the URL of its plan page, where the plan can be bought. Read-only.
- **Get eSIM data plans for a country or region** (`travel.esim_get_esim_plans.get`): List the AEY Mobile travel eSIM data plans offered for one country or region: data volume, validity in days and price in euros, plus the unlimited daily plan when there is one. Same plans and prices as the country page on aey-mobile.com. Read-only: buying happens on the returned page.
- **Prepare a trip** (`travel.esim_prepare_trip.get`): Prepare a trip to one country in one call: the AEY Mobile eSIM data plan that covers the stay, its price per traveller and for the group, the local mobile networks it uses, whether the phone supports eSIM, the verified local emergency numbers and the local time. Shown as a card in assistants that support it. Covers one country at a time. Read-only: nothing is bought.
- **eSIM help, conditions and travel tools** (`travel.esim_get_esim_help.get`): Answers about an AEY Mobile eSIM: buying, installation, refund, top-up, keeping the usual number, no connection, the travel tools of the free app, contact. Without a topic, returns all of them. Read-only.
