# CheckWebsiteNow

Check if a website is down, explain browser errors and score agent readability (MCP, WebMCP).

Hosted MCP server `https://checkwebsitenow.com/mcp`, listed in the official MCP registry as `com.checkwebsitenow/checker`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How the Agent Readability Score works** (`tools.checker_get_agent_readability_method.get`): The versioned method of the CheckWebsiteNow Agent Readability Score: groups, 14 weighted checks, calculation, caps, bands and limits, including how MCP and WebMCP are judged. Not an official standard.
- **Explain an error message** (`tools.checker_explain_error.get`): Look up a browser error, HTTP status code or pasted error text (e.g. "ERR_CONNECTION_REFUSED", "503"). Returns up to five ranked matches with step-by-step guidance: visitor steps and owner steps, plus the guide url. Lookups carry no ads, as on our website; optional labelled offers come only with check_website results.
- **List known error messages** (`tools.checker_list_errors.get`): List knowledge-base entries, optionally filtered by category or kind.
- **List curated status pages** (`tools.checker_list_status_sites.get`): Popular services with a status page on CheckWebsiteNow and, only where verified, their official status link. Each site has a short editorial "about" text and typical problems linked to error guides (error_slug, url); category_fixes lists general fixes per category. Editorial, not live user reports.
- **Service method, limits and inventory** (`tools.checker_get_service_info.get`): Public service metadata: measurement method, limits, schema versions and knowledge-base counts. Never visitor analytics.
