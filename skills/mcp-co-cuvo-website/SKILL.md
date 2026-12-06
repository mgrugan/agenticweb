# co.cuvo/website

Cuvo Health published site content and live discovery-call booking tools for AI agents.

Hosted MCP server `https://cuvo.co/mcp`, listed in the official MCP registry as `co.cuvo/website`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cuvo overview and FAQ** (`tools.website_get_overview.get`): What Cuvo Health is, who it is for, and the canonical FAQ: the white label telehealth platform that operates the licensed clinic behind consumer brands.
- **Published pricing** (`tools.website_get_pricing.get`): Cuvo's published pricing as markdown: plan tiers with setup fees, the flat $25 per-consult fee, no revenue share, commercial terms, and add-ons.
- **List comparison pages** (`tools.website_list_comparisons.get`): List every Cuvo-vs-competitor comparison page (slug, competitor name, one-line summary, facts-reviewed date).
- **List blog articles** (`tools.website_list_articles.get`): List every published article on the Cuvo blog (slug, title, excerpt, date, category): telehealth compliance, pharmacy, and growth guides.
- **Gross and contribution margin calculator** (`tools.website_calculate_margins.get`): Calculate gross margin, contribution margin, contribution margin per patient and monthly profit or loss for a telehealth or DTC health brand from one month of numbers. Arithmetic on the inputs supplied, not a forecast: nothing is stored and no Cuvo Health data is used. Returns JSON with the results, a line-by-line statement and a link that opens the calculator with the same numbers.
- **Check discovery-call availability** (`tools.website_get_availability.get`): Next open 30-minute discovery-call slots on the Cuvo team's calendar, in the user's timezone. Call before offering any times; returns each slot's startIso and human label.
