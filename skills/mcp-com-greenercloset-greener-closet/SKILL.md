# Greener Closet

Score clothes by disclosed fiber content: fabric labels, products, brands, alternatives.

Hosted MCP server `https://greenercloset.com/mcp`, listed in the official MCP registry as `com.greenercloset/greener-closet`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find clothing by fiber content** (`tools.greener_closet_find_alternatives.search`): Use this when the user wants clothing with specific fiber content or an alternative to a brand, for example "leggings like Lululemon without polyester", "Vuori dupes without synthetic fabric", "natural fiber underwear for women", "linen shirts for men with no synthetics" or "polyester-free socks". For a PFAS-free request it can find clothing with no synthetic fibers, but fiber content is not a PFAS test. Returns products Greener Closet has analyzed, highest score first, with their disclosed fiber breakdown. Fiber exclusions only count products whose full composition is disclosed. It doesn't fi
