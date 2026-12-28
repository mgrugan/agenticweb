# Doors Funded: 1-4 unit investor lender terms

Published terms of 13 investor lenders for 1-4 unit rentals, flips and builds, with a deal match.

Hosted MCP server `https://doorsfunded.com/mcp`, listed in the official MCP registry as `com.doorsfunded/doorsfunded-com`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get one lender's published terms** (`shopping.doorsfunded_com_get_lender_terms.get`): One investor lender's published DSCR, fix and flip, construction and portfolio terms, as sourced text and as numbers, with the source URLs and the date they were read. Slugs: kiavi, lima-one, rcn-capital, visio-lending, lendingone, easy-street-capital, corevest, new-silver, angel-oak, griffin-funding, dominion-financial, temple-view-capital, asset-based-lending.
- **Is this quoted rate fair?** (`shopping.doorsfunded_com_check_rate.get`): Use when an investor asks whether a rate they were quoted on a rental, DSCR, flip or bridge loan is good, normal or high. Compares it with real 2025 loans on 1-4 unit investment property from federal mortgage records (155,303 rental, 62,745 short-term), by loan size and loan-to-value, and for 30-year loans allows for the move in the 10-year Treasury since. Returns a one-line answer, the middle half of rates, how many loans it is based on and what the data cannot see (credit score, points, fees).
