# Lentra Convenience Hub

Configure Lentra convenience hubs, get rent indications, book a call and request proposals.

Hosted MCP server `https://lentrahub.com/mcp`, listed in the official MCP registry as `com.lentrahub/hub`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lentra hub options** (`media.hub_get_hub_catalog.get`): List every option Lentra's hub configurator offers: the two designs, two sizes, finishes, trims, add-on modules, contract terms, countries and the two operating models. Call this first if you do not know the options.
- **About Lentra** (`media.hub_about_lentra.get`): What Lentra is and how its convenience hubs work (rentals, a 24/7 in-building shop, the resident app, the two operating models, who it serves). Returns Lentra's own llms.txt.
- **Suggest a hub for a building** (`media.hub_suggest_hub_configuration.get`): Suggest a Lentra hub configuration for a building, with the reasons, a rent indication (if the country is given) and a configurator link the person can open. Nothing is saved or sent. Use configure_hub to save a configuration for the Lentra team.
- **Estimate Fixed Rent** (`media.hub_estimate_rent.get`): Estimate the monthly rent Lentra would pay the building under the Fixed Rent model for a configuration. An indication, not a quote. Nothing is saved.
