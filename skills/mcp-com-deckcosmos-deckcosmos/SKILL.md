# DeckCosmos

Magic: The Gathering Commander deck builder: card synergies, combos, deck checks and rules lookups.

Hosted MCP server `https://deckcosmos.com/mcp`, listed in the official MCP registry as `com.deckcosmos/deckcosmos`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Build a deck** (`tools.deckcosmos_build_deck.get`): Build a complete, legal deck, the same as the website's deck builder. Commander (default): 100 cards around a commander, using its build plan, synergies, a role balance (ramp, draw, removal, wipes, protection), a mana base sized by Frank Karsten's formulas, and a target power bracket (2 core, 3 upgraded, 4 optimized; Game Changers and infinite combos follow the bracket). Three ways to choose: give a commander (or any card to build around), or criteria (theme, creature type, colors) and the best-fitting commander is picked, or nothing for a random popular commander. Also builds 60-card Standard
