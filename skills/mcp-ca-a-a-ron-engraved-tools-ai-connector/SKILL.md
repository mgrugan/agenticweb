# A-A-RON ENGRAVED free tools

Free laser, CNC and 3D-print design tools: boxes, signs, ornaments, coins and more, as design links.

Hosted MCP server `https://tools.a-a-ron-engraved.ca/mcp`, listed in the official MCP registry as `ca.a-a-ron-engraved.tools/ai-connector`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the makers** (`tools.ai_connector_list_makers.get`): Lists what CAD Designer on A-A-RON ENGRAVED can make: the ready-made makers (boxes, word signs, ornaments, name pendants, coins, star maps and more) and the basic shapes. Call this first.
- **Find fonts** (`tools.ai_connector_find_fonts.search`): Finds font ids for words (the words part, and maker choices marked as fonts). Search by name or by group: s script, f fun & bold, c classic, m modern, x stencil, o old style, t typewriter.
- **List the tool pages** (`tools.ai_connector_list_tools.get`): Lists every free tool page on A-A-RON ENGRAVED (word signs, boxes, ornaments, coins, V-bit carving, tumbler wraps, test grids, pricing and more): what each is for and what the person adds after opening (a photo, for some). Use open_tool to give the person a link that opens one with settings filled in.
- **List Aaron's creations** (`tools.ai_connector_list_creations.get`): Lists Aaron's creations: ready-made designs on A-A-RON ENGRAVED (a dungeon and castle terrain kit, games such as cribbage boards and a chess set with each piece on its own, home and gift designs, templates), each with its size, a link that opens it in CAD Designer and a template link to start the person's own from it, and its options (switches such as a lake map's relief lines, on unless turned off). Search by words or a category. Use get_creation for one creation's cheat sheet.
- **Find feature requests** (`tools.ai_connector_find_requests.search`): Lists the feature and design requests shared on https://www.a-a-ron-engraved.ca/requests: each one's title, status (heard, planned, building, done, not planned for now), votes and our reply. Search with a few words to see if what the person wants was already asked for.
