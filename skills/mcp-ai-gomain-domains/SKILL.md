# GoMain

Domain availability and prices from 40+ registrars, name checks, DNS setup, and a domain broker

Hosted MCP server `https://gomain.hottub.workers.dev/mcp`, listed in the official MCP registry as `ai.gomain/domains`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Suggest available domain names** (`tools.domains_suggest_names.get`): Turn a few keywords into domain name candidates (the words joined, with common prefixes and suffixes, across several TLDs), check each with its registry, and return the available ones with prices. For your own name ideas, use check_availability.
- **Search names for sale on GoMain** (`tools.domains_search_domains_for_sale.search`): Search domains their owners have listed for sale with GoMain (each owner proved control of the name). Returns asking prices where set; make_offer buys or negotiates.
