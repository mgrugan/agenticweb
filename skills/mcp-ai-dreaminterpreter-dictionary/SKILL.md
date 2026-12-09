# Dream Interpreter AI

Dream symbol meanings, and which symbols show up in real dreams by country.

Hosted MCP server `https://dreaminterpreter.ai/mcp`, listed in the official MCP registry as `ai.dreaminterpreter/dictionary`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search dream symbols** (`tools.dictionary_search_dream_symbols.search`): Symbol names in the dream dictionary that contain a word, those starting with it first, up to 20. For finding the exact name to look up, or the symbols that share a word ("teeth" finds "teeth falling out" and others).
- **Dreams by country** (`tools.dictionary_dreams_by_country.get`): What people in a country dream about, from real dreams on Dream Interpreter AI: the country's standout symbol (much more common there than in the rest of the world) and its most common symbol, with how many dreams were counted. Without a country, every country with enough dreams.
- **Common dream symbols** (`tools.dictionary_common_dream_symbols.get`): The symbols that come up most often in dreams written in English on Dream Interpreter AI, most common first, each with the start of its meaning and its page.
