# Present of AI

Free, read-only data on about 4,900 AI companies, open AI jobs and dated AI news, with source links.

Hosted MCP server `https://presentofai.com/mcp`, listed in the official MCP registry as `com.presentofai/present-of-ai`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI companies** (`media.present_of_ai_search_ai_companies.search`): Find AI startups and companies by topic, sector, country, funding stage, founding year or whether they are hiring. Example: query 'clinical documentation', country 'Australia'. Returns name, one-liner, sector, country, funding facts, website and the presentofai.com page URL.
- **List sectors and countries** (`media.present_of_ai_list_sectors_countries.get`): Valid sector and country names with company counts.
- **Find AI jobs** (`media.present_of_ai_find_ai_jobs.search`): Open roles at AI companies, searchable by keyword, company, function (Engineering, Product, Sales, AI & Data, ...) and place (city, country or Remote).
- **Latest AI news** (`media.present_of_ai_latest_ai_news.get`): Dated, source-linked AI news events, newest first, optionally filtered by keyword or company. Each item links to the primary source and to our article.
- **What is trending in AI** (`media.present_of_ai_whats_trending.get`): Topics currently trending across AI companies we track (with example companies and latest news) and the companies hiring the most.
