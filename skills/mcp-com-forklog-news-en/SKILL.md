# ForkLog Reader (English default)

Search and cite public ForkLog RU, EN, UA reporting and the r3al1ty feed and archive.

Hosted MCP server `https://forklog.com/en/wp-json/fl-agent/v1/mcp/news`, listed in the official MCP registry as `com.forklog/news-en`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest from ForkLog and r3al1ty** (`search.news_en_forklog_latest.get`): List published articles, newest first. Select a source, language or date range. Returns excerpts and canonical links for citation.
- **Search ForkLog and r3al1ty** (`search.news_en_forklog_search.search`): Find published articles for a topic. Select a source, language or date range. Returns excerpts and canonical links for citation.
