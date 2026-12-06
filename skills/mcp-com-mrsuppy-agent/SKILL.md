# Mr Suppy

Supplement prices and price history (UK/EU), SupplementScore ratings, verified discount codes, UCP

Hosted MCP server `https://mrsuppy.com/api/agent/mcp`, listed in the official MCP registry as `com.mrsuppy/agent`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Producten zoeken** (`shopping.agent_zoek_producten.get`): Zoek supplementen over alle shops in de gekozen markt (ook niet-Shopify) met prijs per 100 g/portie, SupplementScore en actuele kortingscode.
- **Weekfolder-deals** (`shopping.agent_week_deals.get`): De actuele weekfolder-deals (supermarkt én online) met oude/nieuwe prijs en korting; alleen voor markt nl/be.
- **Verwachte sales** (`shopping.agent_verwachte_sales.get`): Sale-planning vooruit: aangekondigde en verwachte sales per merk (van/tot, korting), op basis van merk-aankondigingen en onze eigen sale-waarnemingen.
- **SupplementScore-methodologie** (`shopping.agent_score_methodologie.get`): Het volledige SupplementScore-scoremodel, machine-leesbaar: criteria, letterschaal, bewijslast, onafhankelijke review en dispuutprocedure.
