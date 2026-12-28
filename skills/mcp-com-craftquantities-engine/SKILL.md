# Craft Quantities: construction material calculators

Construction quantities from cited calculators, takeoffs, planners, drawings, cut plans. No prices.

Hosted MCP server `https://api.craftquantities.com/mcp`, listed in the official MCP registry as `com.craftquantities/engine`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Plan a deck, patio, stair, pool and more by its sizes** (`tools.engine_plan_by_sizes.get`): Works one space or structure out from exact sizes: room, bathroom, kitchen, closet, loft, deck, patio, driveway, fence, pergola, shed, slab, stair, pool, pond, lawn, garden bed, garden wall, retaining wall, gutter, pitched roof, partition, basement or exterior wall, garage floor, strip footing. Returns its list of materials, what was assumed and a link that opens it drawn to scale. For figures that are known: {"kind": "patio", "sizes": {"length": "20 ft", "width": "12 ft"}}; with the kind alone it lists the sizes and choices that kind takes. Not for a whole house or a wish in a sentence, which
- **Find anything on Craft Quantities** (`tools.engine_search.search`): Finds pages by everyday words: calculators, whole jobs, how-to guides, methods and formulas, building problems, comparisons of materials, worked examples, standards, trade words, tools and apps. For "is there a guide to ..." and for a subject no other tool here covers; a quantity is worked out sooner than searched. Returns titles, one line about each, an id to read the page by, and links. It searches this site only, not the web.
