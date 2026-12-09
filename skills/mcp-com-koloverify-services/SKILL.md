# Kolo Verify services

Expert checks for Indian homeowners before they build: plans, estimates, quotes, contracts.

Hosted MCP server `https://www.koloverify.com/mcp`, listed in the official MCP registry as `com.koloverify/services`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List services by stage** (`tools.services_list_services.get`): Every Kolo Verify service on sale, grouped by the stage of the build it belongs to (architect, floor plan and design, budget, builder, quotations, contract…), with entry prices, turnaround and booking links.
- **List service packs** (`tools.services_list_packs.get`): Kolo Verify's packs: several services bought together for less than their parts, with what each contains, the pack price, the saving and the booking link.
- **How ordering works** (`tools.services_how_to_order.get`): How to buy from Kolo Verify: where services are sold, the minimum order and platform fee, how payment works, refunds, upgrade credit, and the Kolo promise.
