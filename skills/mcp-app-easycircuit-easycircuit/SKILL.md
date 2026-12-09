# EasyCircuit

Electronics prototyping: real parts and pinouts, wiring checks, and shareable circuit designs.

Hosted MCP server `https://easycircuit.app/mcp`, listed in the official MCP registry as `app.easycircuit/easycircuit`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search parts catalog** (`tools.easycircuit_search_parts.search`): Searches EasyCircuit's electronics parts catalog by name, function or role (for example 'OLED display', 'temperature sensor', 'ESP32 board'). Returns matching parts with their catalog ids, interfaces, pin roles, and whether each can be ordered in a kit.
- **Get part pinout** (`tools.easycircuit_get_part_pins.get`): Returns the pinout of an exact part: each pin's function, voltage, direction and polarity, with the source of each fact and any conflicting sources. Long pinouts are paged; next_offset is the offset of the next page.
- **Get part capabilities** (`tools.easycircuit_get_part_capabilities.get`): Returns the electrical capabilities of an exact part: pin roles, drive type, voltage ranges, required terminals, protocols, and whether each fact is physically verified.
- **Catalog summary** (`tools.easycircuit_catalog_summary.get`): Counts catalog parts by status and role.
