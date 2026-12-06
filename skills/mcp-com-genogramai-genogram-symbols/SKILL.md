# Genogram Symbols (GenogramAI)

Open Genogram Notation for AI: 177 symbols, Genogram JSON validation and SVG genogram rendering.

Hosted MCP server `https://genogramai.com/api/mcp`, listed in the official MCP registry as `com.genogramai/genogram-symbols`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List genogram symbols** (`tools.genogram_symbols_list_genogram_symbols.get`): List the genogram symbols the GenogramAI editor draws, optionally for one category, with what each means and how it is drawn. Totals: 64 relationship types (18 partner, 39 emotional, 7 child connections), 9 person symbols, 6 life statuses, 22 medical categories, 9 heritage patterns. Categories: person (Person (gender) symbols, 9); person-marker (Person markers (index person, sexual orientation), 5); status (Life status, 6); partner (Partner relationships, 18); couple-status (Couple history marks, 5); child (Child connections, 7); twins (Twins, 2); family-link (Other family links, 6); immigrati
- **Search genogram symbols** (`tools.genogram_symbols_search_genogram_symbols.search`): Find genogram symbols from a description of how they look or what they mean, in plain words: "dotted line between mother and son", "zigzag with an arrow", "three parallel lines", "two slashes", "bottom half shaded", "symbol for twins", "how to show a stepchild". Returns the best matches, ranked, with meaning, drawing and page URL.
- **Genogram drawing rules** (`tools.genogram_symbols_get_genogram_drawing_rules.get`): The layout and drawing conventions of standard genogram notation: generations in rows, birth order left to right (oldest left), male usually left of his partner, partner order, how couples, children, twins, emotional lines, medical shading, labels and dates are drawn, and what a key must contain. Optional topic: layout, people, couples, children, emotional, medical, labels, key.
