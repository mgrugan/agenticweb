# CarCody

Search car stories, EPA range and MPG charts, and shop software facts. Also takes sponsor requests.

Hosted MCP server `https://carcody.com/mcp`, listed in the official MCP registry as `com.carcody/cars`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What CarCody offers brands** (`shopping.cars_list_sponsorship_options.get`): Every way a brand can work with CarCody (places in list articles and on charts, mentions, guest posts, new articles, sponsorships, listings), each with its id and an example page. Use the ids in request_sponsorship_proposal.
- **Find CarCody pages that fit a product** (`shopping.cars_find_pages.search`): Search CarCody's published stories, lists and charts for a product or topic, for example "dash cam", "EV charger" or "repair shop software". Use it to choose the pages a brand would like to be on.
- **Search CarCody's stories and charts** (`shopping.cars_search_articles.search`): Search the titles of CarCody's published stories, lists, charts and pages. Returns title, address, dates, type (story, list, ranking or page) and a short excerpt. Use get_page to read a result.
- **CarCody's newest stories** (`shopping.cars_latest_posts.get`): The newest published CarCody stories, newest first, from the whole site or one category.
- **AdCP: what CarCody supports** (`shopping.cars_get_adcp_capabilities.get`): AdCP capability discovery for buying agents. CarCody sells its own sponsorships: list them and ask for a proposal here; the deal itself is agreed by e-mail with a person.
