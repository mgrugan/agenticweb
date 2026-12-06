# be.florealholidays/workspace

Floreal Holidays Belgium: live prices and availability; staff run M&E dossiers, day sheets, tasks.

Hosted MCP server `https://mcp.florealholidays.be/mcp`, listed in the official MCP registry as `be.florealholidays/workspace`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Floreal Holidays locations** (`tools.workspace_list_locations.get`): All Floreal Holidays locations in Belgium with their slug, name, kind of site, town, region and coordinates. Use the "slug" as the `domain` argument of every other tool. The "type" is the kind of site, not the accommodation on it — a park can offer hotel rooms, studios, apartments, chalets and camping pitches at the same time; ask list_accommodation_types for that. Locations with bookable=false (the head office) cannot be priced.
- **Frequently asked questions** (`tools.workspace_get_faq.get`): Published questions and answers about Floreal Holidays, optionally narrowed to one location. Answers are multilingual (Dutch, French, English).
- **Gift cards** (`tools.workspace_gift_card_info.get`): Information about Floreal Holidays gift cards: amounts, languages and where to buy one. Gift cards are valid at every location.
