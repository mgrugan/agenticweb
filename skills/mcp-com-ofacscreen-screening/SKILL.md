# OFACScreen Sanctions Screening

Screen names and addresses on US, UN, EU, UK and other sanctions and export-control lists. Free.

Hosted MCP server `https://www.ofacscreen.com/mcp`, listed in the official MCP registry as `com.ofacscreen/screening`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Sanctions lists screened** (`tools.screening_list_sanctions_sources.get`): Every list OFACScreen screens against, each with its code (the value the lists argument of screen_entity and screen_address takes), its name and issuing authority, whether it is core (searched when a screening names no lists), when it was last updated and how many entries it holds. Calling this tool is free.
- **Search sanctions lists** (`tools.screening_search.search`): Search the 14 sanctions and export-control lists for a person or company name. Returns up to 10 listed entries, closest match first, each with an id for fetch and a link to cite. A result is name similarity, not a finding that it is the same party, and an empty result does not clear the name. Free, no account, 100 searches a day from each internet address.
