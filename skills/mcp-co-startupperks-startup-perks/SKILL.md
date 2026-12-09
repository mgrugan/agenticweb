# StartupPerks

Find the startup credits, perks and deals a company qualifies for, across 3,000+ cited programs.

Hosted MCP server `https://startupperks.co/mcp`, listed in the official MCP registry as `co.startupperks/startup-perks`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find startup perks a company qualifies for** (`search.startup_perks_find_startup_perks.search`): Rank the startup credits and perks one specific company can claim, from a catalog of 3,000+ programs (AWS Activate, Google for Startups, Microsoft for Startups, NVIDIA Inception, Anthropic, Stripe Atlas, Mercury, HubSpot and more). Use it when the user describes their own startup and asks what they can get or qualify for; use search_startup_perks to look up a provider or topic without a company profile, and get_startup_perk for one program's full terms. It checks each program's stated eligibility (stage, funding gate, raised-amount cap, company age, region) against the profile, ranks the categ
- **Search startup perks** (`search.startup_perks_search_startup_perks.search`): Search the catalog of 3,000+ startup programs by provider, program or topic. Use it for questions like "Does Stripe have a startup program?" or "Which providers give GPU credits?", or to browse a category, a benefit type, or programs open to any startup without investor or accelerator backing; use find_startup_perks instead when the user wants what a specific company qualifies for. A provider or program name returns only programs that carry that name; a topic (CRM, banking, GPU, payroll) also matches the category that covers it, and rarer words weigh more. Programs whose applications are pause
