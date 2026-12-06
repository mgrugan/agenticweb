# Answering Service Care

Read-only facts about Answering Service Care: company info, services, pricing, site search.

Hosted MCP server `https://answeringservicecare.com/mcp`, listed in the official MCP registry as `com.answeringservicecare/public`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company info** (`search.public_get_company_info.get`): Returns Answering Service Care's company facts: description, phone, email, postal address, founding date, official profiles, and links to key pages such as pricing, reviews, FAQ and contact. Use it when someone asks how to reach ASC, where it is, or whether it is a legitimate business. Pass fields to get only some of them.
- **List services** (`search.public_list_services.get`): Returns every service ASC sells (live and AI answering, virtual receptionist, appointment scheduling, live chat, SMS, call center and more), each with a description, page URL and markdown URL, plus the core offering and its add-ons. Use it when someone asks what ASC offers or whether it handles a specific need; pass search to narrow the list.
- **Get pricing** (`search.public_get_pricing.get`): Returns current plans and prices in USD, grouped by service: price per billing cycle, included minutes or chats, overage rates and features, plus sales terms for volume, contracts, HIPAA and custom quotes. Use it to compare plans, estimate a monthly bill or quote a price. Filter by service or billing_cycle to keep the answer short.
- **Search the site** (`search.public_search_site.search`): Full-text search over ASC's service, industry, location and blog pages. Returns up to 20 results, each with a title, URL, page type, description and markdownUrl. Use it to find the page that answers a specific question (an industry, a city, a feature), then pass a result's path to read_page for the full text.
