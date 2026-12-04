# com.eacpartners/concierge

Public tools for EAC Partners: offerings, insights, and appointment requests.

Hosted MCP server `https://concierge.eacpartners.com/mcp`, listed in the official MCP registry as `com.eacpartners/concierge`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_business_card** (`tools.concierge_get_business_card.get`): Returns the public EAC Partners business card: name, emails, phone, address, time zone, and website.
- **list_offerings** (`tools.concierge_list_offerings.get`): Lists EAC Partners offerings, including a footnote of small demonstrations built by EAC Partners. The ERP title comes from configuration.
- **get_privacy_notice** (`tools.concierge_get_privacy_notice.get`): Returns the Concierge privacy notice. Host AI vendors may see tool calls and tool results.
- **list_insights** (`tools.concierge_list_insights.get`): Lists Insights articles with title, summary, date, and canonical URL. Full article text is not included.
- **search_insights** (`tools.concierge_search_insights.search`): Searches Insights titles and summaries. Returns a summary and canonical URL.
