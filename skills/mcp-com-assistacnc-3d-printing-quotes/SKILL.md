# Assista CNC: instant 3D printing quotes

Instant firm prices for custom 3D-printed parts from STL, 3MF or STEP. No account or API key.

Hosted MCP server `https://assistacnc.com/mcp`, listed in the official MCP registry as `com.assistacnc/3d-printing-quotes`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **3D printing and CNC catalog (materials, finishes, prices, lead times)** (`developer.n3d_printing_quotes_get_catalog.get`): Get Assista CNC's custom 3D printing catalog: the 11 FDM materials (PLA, PETG, ASA, ABS, TPU, Nylon, glass-filled Nylon, PC-ABS, PPA-CF, PPS-CF, PEEK) with their properties and minimum price per part, finishes (layer heights), infill, build volume (340 x 320 x 340 mm), pricing rules, lead times, US shipping and the 5 % price-match offer; and the CNC machining options (metals and plastics, complexity, tolerances). Free, no account or API key. Use it to choose material, infill and finish ids before get_quote.
- **Filament colours in stock** (`developer.n3d_printing_quotes_check_stock.get`): List the colours Assista CNC can 3D print each material in, with status in_stock, low, special_order (adds restock_days) or out. Call it to pick valid colour names for get_quote. No account needed. Quantities are not published.
