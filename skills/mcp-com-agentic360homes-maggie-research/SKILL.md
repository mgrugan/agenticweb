# Maggie | Naples Real Estate Intelligence

Read-only Naples recorded home sales, neighborhood comparisons and verified community amenities.

Hosted MCP server `https://agentic360homes.com/research-mcp`, listed in the official MCP registry as `com.agentic360homes/maggie-research`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_naples_changes** (`tools.maggie_research_get_naples_changes.get`): Read material changes to Naples ownership fees, club access, amenities and recorded sale benchmarks. Save the cursor for incremental updates or subscribe to the returned event stream. No client data.
- **get_research_catalog** (`tools.maggie_research_get_research_catalog.search`): Discover Maggie’s Livingston Woods and Pine Ridge Estates buyer guides and comparison, public research report indexes and direct community report URLs, source and reporting periods, community coverage, amenity directory and public A2A Agent Card for agent-to-agent tasks. Includes links to the separate referral MCP and website intake. Updates at https://agentic360homes.com/agent-updates.html and https://agentic360homes.com/api/agent-updates. Optional PropertyAgent Network directory for other real estate AI services and provider listings at https://propertyagent-network.jringrealty.chatgpt.site/
