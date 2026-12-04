# MadMax Trade Supply parts

Search replacement filters, alarms, batteries and parts; check fit; get a pre-filled cart link.

Hosted MCP server `https://www.madmaxsupply.com/mcp`, listed in the official MCP registry as `com.madmaxsupply/parts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search parts** (`search.parts_search_parts.search`): Search MadMax Trade Supply's in-stock catalog (refrigerator and water filters, HVAC air filters, humidifier pads, sump and septic alarms/parts, radon mitigation parts, batteries, LED bulbs, pool and spa filters) by keyword, OEM part number, filter size (e.g. 16x25x1) or brand. Returns live USD prices for the ship-to state.
- **What fits** (`search.parts_check_fit.get`): Find the replacement we carry for an OEM part number (e.g. WF3CB, XWF, Aprilaire 35, LT700P), a nominal air filter size (e.g. 20x25x4) or a system/model name. Matching is based on our product titles.
- **List categories** (`search.parts_list_categories.get`): Product categories with their slugs and page URLs.
- **Store policies** (`search.parts_get_store_policies.get`): Shipping, sales tax, payment, returns, subscriptions and contact details for MadMax Trade Supply.
