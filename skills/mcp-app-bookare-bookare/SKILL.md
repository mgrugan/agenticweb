# Bookare

Online booking for gyms, salons, restaurants and stays. No commission, free plan. Set up by your AI.

Hosted MCP server `https://bookare.app/mcp`, listed in the official MCP registry as `app.bookare/bookare`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Kinds of business** (`tools.bookare_list_business_types.get`): The kinds of business Bookare can run, with how they work (classes, appointments, stays, tables) and the ready-made templates for each.
- **Plans and prices** (`tools.bookare_get_plans.get`): Bookare plans with their prices for a country (excluding VAT), limits and features, the free trial and the commission (none). The Free plan has no time limit; every new venue gets a free trial of Pro without a card.
