# Gatekarn

Search and read gatekarn.com, the POS for parks: products, waivers, pricing. No auth.

Hosted MCP server `https://gatekarn.com/mcp`, listed in the official MCP registry as `com.gatekarn/site`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Gatekarn website** (`search.site_search_gatekarn_site.search`): Search every page of gatekarn.com for a question or keywords (products, waivers, pricing, hardware, security, payments) and return the best-matching pages with a short excerpt each. Use get_gatekarn_page to read a result in full.
- **List Gatekarn web pages** (`search.site_list_gatekarn_pages.get`): List every page on gatekarn.com with its title, URL, Markdown URL and one-line description. Use to browse instead of searching.
- **Show the Gatekarn demo request form** (`search.site_show_gatekarn_demo_form.get`): Show the person the Gatekarn demo request form, so they can check their details and send the request themselves. Use when someone wants a demo, pricing for their park or to start using Gatekarn. Pass any details they already gave you to prefill it. Sends nothing by itself. In clients that cannot show the form, give the person https://gatekarn.com/demo/.
