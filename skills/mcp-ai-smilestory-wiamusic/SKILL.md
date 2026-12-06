# WIA Music catalog

Search the WIA Music catalog of original K-pop, K-trot and K-ballad songs: details, key, BPM.

Hosted MCP server `https://mcp-wiamusic.smilestory.ai/mcp`, listed in the official MCP registry as `ai.smilestory/wiamusic`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search WIA Music catalog** (`shopping.wiamusic_search_songs.search`): Search the public WIA Music catalog of original K-pop / K-trot / K-ballad songs (each sold as a 1-of-1 bundle with sheet music). Filter by text, genre, musical key, BPM range, or available score formats. Read-only; purchasing is done on the website. For copyright screening of arbitrary audio use the Music Check MCP. (WIA Music 공개 카탈로그 검색. 구매는 웹에서.)
- **List catalog genres, keys, languages** (`shopping.wiamusic_list_catalog_facets.get`): List the current WIA Music catalog facets: genres, musical keys, vocal types, languages and total song count. Useful before calling search_songs. (카탈로그 장르·키·언어 목록.)
