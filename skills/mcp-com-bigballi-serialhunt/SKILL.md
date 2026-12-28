# SerialHunt

US bill serial numbers: star note print runs and fancy serial patterns with exact odds.

Hosted MCP server `https://bigballi.com/SerialHunt/mcp`, listed in the official MCP registry as `com.bigballi/serialhunt`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find the rarest US star note runs** (`tools.serialhunt_find_star_runs.search`): The smallest US star note print runs on record, smallest first (top 10), optionally for one denomination, series or Federal Reserve Bank: the notes printed, the rarity band and the serial range to watch for. Covers both kinds of run: stars that replaced spoiled sheets before cutting and stars that replaced whole packs of 100 after it. Both circulate.
- **List fancy serial number patterns** (`tools.serialhunt_list_serial_patterns.get`): The 17 fancy serial number patterns collectors look for on US bills (ladder, solid, radar, repeater, binary, birthday, low serial and the rest): a strict definition, an example, how many of the 100,000,000 possible eight-digit serials match, and the odds.
- **Star note figures coverage** (`tools.serialhunt_get_coverage.get`): Which denominations and series the star note print run figures cover, with the Federal Reserve districts and number of star runs on record for each, the sources, the date of the last update and any known gap.
