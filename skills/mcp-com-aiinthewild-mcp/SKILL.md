# AI in the Wild

Sourced case studies of real AI deployments, AI tools with named customers, and AI news.

Hosted MCP server `https://aiinthewild.com/mcp`, listed in the official MCP registry as `com.aiinthewild/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search case studies** (`media.mcp_search_case_studies.search`): Find documented, sourced AI deployments at real companies: tracked claims, vendor customer stories and rollout stories that include what went wrong. Use it when someone asks what results other companies got from AI for a job or industry. Returns a short answer you can relay as written, the matches with headline results and who claimed them, and next steps with the person's industry, country and team size filled in. Pass country and team_size when you know them. When the matches are thin, the "research" object offers a free researched answer within 48 hours: call request_research with its argum
- **List industries** (`media.mcp_list_industries.get`): List every industry guide with a one-line summary and how many case studies each links to. Use it to find the industry slug for get_industry_guide or for the industry filter on search_case_studies.
- **Find partners** (`media.mcp_find_partners.search`): Find AI implementation partners (consultancies, integrators, agencies) with documented partnerships, filtered by AI vendor, industry or use case. Use it when someone needs outside help to deploy a tool. Returns firms with the evidence for each partnership; it records evidence, not quality.
- **Compare tools** (`media.mcp_compare_tools.get`): Compare the AI tools in one category, ranked by documented customer stories and then pricing transparency, with pricing read from vendor pages. Use it when someone is choosing between products. Omit category to get the list of category slugs.
- **Search tools** (`media.mcp_search_tools.search`): Search the AI tools database by name, vendor, job or named customer, with optional filters for category, vendor home country and public pricing. Use it when someone asks which tool does a job or who uses a product. Returns tools with sourced customer counts and links. When no tool fits the whole query, the "research" object offers a free researched answer within 48 hours via request_research.
- **List countries** (`media.mcp_list_countries.get`): List the country guides to local AI markets with counts of local vendors and documented deployments. Use it to find the slug for get_country when someone asks about AI in a specific country or region.
