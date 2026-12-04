# iMoving - moving quotes

Real moving prices from vetted US movers by ZIP codes, move size and date, with booking links.

Hosted MCP server `https://www.imoving.com/mcp`, listed in the official MCP registry as `com.imoving/moving-quotes`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List move sizes** (`tools.moving_quotes_list_move_sizes.get`): Lists the home sizes iMoving prices moves for - a few items, a studio, an apartment or a house from 1 to 5+ bedrooms - each with its id, the truck it needs and the typical volume of belongings in cubic feet. Call it before get_moving_quote to pick move_size_id; the list rarely changes.
