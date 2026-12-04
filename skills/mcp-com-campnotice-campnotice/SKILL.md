# Camp Notice

Email alerts when a summer camp opens sign-ups, or when a sold-out camp has a seat open.

Hosted MCP server `https://campnotice.com/mcp`, listed in the official MCP registry as `com.campnotice/campnotice`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List public pages** (`tools.campnotice_list_pages.get`): List every public Camp Notice page — home, the watch wizard, pricing, and the policies — with its path, title and one-line description. Start here, then read one with get_page.
- **Search the guides** (`tools.campnotice_search_docs.search`): Search Camp Notice pages and FAQs by keyword — waitlist, full camp, alerts, pricing — and get back the matching pages with the passage that matched.
- **Get pricing** (`tools.campnotice_get_pricing.get`): Get what Camp Notice costs: one price, per camp, paid once — no subscription and no tiers. Read from the same constant the site prints, so it is never a stale quote.
- **List states with camps** (`tools.campnotice_list_camp_states.get`): List the US states the camp directory covers, each with how many camps it lists. Use a state code from here as the "state" filter of search_camps.
