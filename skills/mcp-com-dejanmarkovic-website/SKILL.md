# Dejan Markovic website

Read-only facts from dejanmarkovic.com: WordPress services, prices, articles and business details.

Hosted MCP server `https://mcp.dejanmarkovic.com/mcp`, listed in the official MCP registry as `com.dejanmarkovic/website`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List services** (`tools.website_list_services.get`): Lists every service this business offers, each with its page title, URL and one-line description, read from the site's llms.txt. Use it first to see what the business does.
- **Consultation options and prices** (`tools.website_get_consultation_options.get`): Lists the ways to start working with this business (free call, paid sessions, pricing page), each with its URL, description and the USD prices published in the page's own schema. Use it when the user asks about cost or booking.
- **Search articles** (`tools.website_search_articles.search`): Searches the site's blog posts and returns title, URL, date and excerpt for each match (at most 10). Use get_page on a result URL for the full text.
- **Company facts** (`tools.website_get_company_facts.get`): Returns the business facts the site publishes in its home page schema: name, description, address, phone, email, founding date and profile links. Use it to describe or contact the business correctly.
