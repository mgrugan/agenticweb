# Bright Ideas Electric

Facts about Bright Ideas Electric Corp, a licensed electrician in Ringwood, NJ.

Hosted MCP server `https://brightideascorp.com/mcp`, listed in the official MCP registry as `com.brightideascorp/brightideas`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Business facts** (`tools.brightideas_get_business_info.get`): Bright Ideas Electric Corp's facts: name, owner, NJ license and business permit numbers, the years it has worked since, office hours, emergency service, phone, where it is based, the service area in one line, credentials and review profile links.
- **List services** (`tools.brightideas_list_services.get`): The electrical services the business offers, one line each: slug, name, a one-sentence summary and the page URL.
- **One service in full** (`tools.brightideas_get_service.get`): One service page in full: headline, introduction, what is included, benefits and risks where the page lists them, its questions and answers, and the page URL.
- **Check the service area** (`tools.brightideas_check_service_area.get`): Whether a New Jersey town is on the service-area list, and the full list of towns by county. With no town, the list alone.
- **Reviews and ratings** (`tools.brightideas_get_reviews.get`): The review platforms with each rating and review count, the total and the review-weighted average, the month they were checked, and recent reviews quoted as written (first name and last initial).
- **Search the FAQs** (`tools.brightideas_search_faq.search`): Questions and answers from every service page that contain all the given words, each with its service and page URL. An optional slug keeps one service's.
