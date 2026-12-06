# Eyes on Flash

Sourced NAND, DRAM, HBM, SSD controller, HDD and memory-market figures, each with its source link

Hosted MCP server `https://eyesonflash.com/mcp`, listed in the official MCP registry as `com.eyesonflash/eyes-on-flash`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Eyes on Flash datasets** (`tools.eyes_on_flash_list_datasets.get`): The datasets this server searches (NAND, DRAM and HBM dies, controllers, hard drives, standards, company results, fab sites), with how many records each holds and the page that shows them.
- **Search Eyes on Flash figures** (`tools.eyes_on_flash_search_records.search`): Find sourced figures by words that must all appear in a record (maker, part, measure, company, quarter, site), e.g. "Samsung V9 layers" or "SK hynix revenue 2026-Q3". Up to 50 records per call, each with its source URL and an Eyes on Flash cite.
