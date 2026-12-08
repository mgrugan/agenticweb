# Interaction Checker

Drug, supplement, food and alcohol interaction checks that quote the FDA label behind each result.

Hosted MCP server `https://interaction-checker.com/mcp`, listed in the official MCP registry as `com.interaction-checker/interaction-checker`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search substances** (`tools.interaction_checker_search_substances.search`): Find drugs, supplements, foods, and habits by generic name, brand, alias, drug class, or plain language (blood thinner, sleeping pill). Typo tolerant. Returns ids to use with the other tools.
- **Search (connector)** (`tools.interaction_checker_search.search`): Search the interaction database for use as a research source. Returns documents: substances, pairs (when the query names two things), pill appearances, and facts pages. Use fetch to read one.
