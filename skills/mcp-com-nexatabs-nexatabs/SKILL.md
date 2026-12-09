# NexaTabs - Tab Manager, Workspaces & Session Saver

Official read-only facts on NexaTabs, the Chrome and Edge tab manager: features, Answers, version.

Hosted MCP server `https://www.nexatabs.com/_functions/mcp`, listed in the official MCP registry as `com.nexatabs/nexatabs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **NexaTabs overview** (`tools.nexatabs_nexatabs_overview.get`): Read-only product snapshot for NexaTabs (name, display title, Chrome and Edge only, version, pricing, local-first model, publisher, store/site/docs/Answers links, Answer and Feature counts). Use for a company/product brief; use nexatabs_search for ranked queries, nexatabs_list to browse titles/URLs, nexatabs_get for one Answer or Feature by slug or URL.
- **Search NexaTabs knowledge** (`tools.nexatabs_nexatabs_search.search`): Read-only ranked keyword search across Answers, Features, and blog posts from the NexaTabs KB. Use when you have a query; use nexatabs_list to browse without ranking, nexatabs_get for one record, nexatabs_overview for a summary. Optional locale filters Answers (en/de/fr/es). Returns query, results[{path,score,record}], total, offset, limit, nextOffset.
- **List NexaTabs knowledge items** (`tools.nexatabs_nexatabs_list.get`): Read-only browse of Answers, Features, or blog (title, url, section, date when present). Use to page through a section; use nexatabs_search for ranked queries, nexatabs_get for full text, nexatabs_overview for a summary. Unknown section values are rejected. Returns items[{title,url,section,date?}], total, offset, limit, nextOffset.
