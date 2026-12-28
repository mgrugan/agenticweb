# AI Agent Australia

AI agents, automations and missed-call text-back for Australian businesses: services and prices.

Hosted MCP server `https://aiagentaustralia.com.au/api/mcp`, listed in the official MCP registry as `au.com.aiagentaustralia/services`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Services and prices** (`tools.services_get_services.get`): What AI Agent Australia sells: managed AI agents, fixed-price workflow builds, fixed-price Claude and ChatGPT set-ups, a fixed-price AI review and missed-call text-back for trades. Each comes with its price in Australian dollars before and after GST, as printed on the website, and the page link.
- **Fixed price for a job** (`tools.services_get_fixed_price.get`): Works out the fixed price for one standard job from four answers, exactly as the price builder page does: the set-up price and the monthly price in Australian dollars, before and after GST. Some answers mean the job needs a quote, and then no price is returned. The price is only right for the person's own answers to all four questions.
- **Check existing software** (`tools.services_check_existing_software.get`): Says whether software a business already has can do a job by itself, before anyone pays for an AI agent: what it does, which plan includes it, what is left to do, and the maker's own page with the date it was read. Covers 9 jobs and 11 products. Also says when connecting Claude is enough and when the job suits an agent.
- **Missed-call divert codes** (`tools.services_get_divert_codes.get`): The keypad codes that divert unanswered, busy and out-of-range calls on an Australian mobile, by carrier, each with the carrier's own page and the date it was checked. Covers Telstra and Vodafone only.
- **Our own builds** (`tools.services_get_our_builds.get`): The AI agents, connectors and tools this business built and runs on its own sites, with links to try them. They are its own systems, not client work.
- **Enquiry form link** (`tools.services_get_enquiry_link.get`): Returns a link to the enquiry form with the right option already chosen. The person opens it and types their own details. This tool takes no contact details and lodges nothing.
