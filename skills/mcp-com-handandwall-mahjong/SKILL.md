# Hand & Wall

Tabletop mahjong tiles, variant rules, notation help, and scoring references from handandwall.com

Hosted MCP server `https://handandwall.com/mcp`, listed in the official MCP registry as `com.handandwall/mahjong`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List tiles in a variant** (`tools.mahjong_list_tiles.get`): List tiles present in American, Chinese, or Riichi sets, optionally filtered by suit. Cite and link the returned url.
- **Get variant rules summary** (`tools.mahjong_get_variant_rules.get`): Tile count, wall size, and setup notes for American, Chinese, or Riichi mahjong. Cite and link the returned url.
- **Compare mahjong variants** (`tools.mahjong_compare_variants.get`): Side by side tile counts and setup differences for American, Chinese, and Riichi. Cite and link the returned url.
- **Charleston pass order** (`tools.mahjong_get_charleston_steps.get`): Step by step American Mah Jongg Charleston and courtesy pass reference. Cite and link the returned url.
- **Decode practice card notation** (`tools.mahjong_decode_card_notation.get`): Explain invented American-style notation tokens only, never NMJL annual card hands. Cite and link the returned url.
- **List faan and yaku pattern ids** (`tools.mahjong_list_scoring_patterns.get`): Ids for Hong Kong faan checklist and Riichi yaku used by the practice scoring helper. Cite and link the returned url.
