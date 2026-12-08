# Typeza

Take the Typeza personality test in the chat and see how two socionics types get along.

Hosted MCP server `https://api.typeza.ai/mcp`, listed in the official MCP registry as `ai.typeza/typeza`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List personality types** (`tools.typeza_list_personality_types.get`): List the 16 Typeza personality types: name, subtitle, quadra and the typeza.ai page of each. Call it when the person wants an overview of the types or you need the exact Typeza names. Outputs use Typeza type names (Analyst, Craftsman), never codes. Only English is available for now; any other language returns English.
- **List relationship types** (`tools.typeza_list_relationship_types.get`): List the 16 socionics relationship types: name, one-line tagline, category (comfortable, neutral or tense) and the typeza.ai page of each, with the disclaimer to show alongside them. Call it for an overview of how types relate. Duality is the relation for partners and friends; for work, describe pairs as business relations. Typeza describes patterns between types, not what to do.
