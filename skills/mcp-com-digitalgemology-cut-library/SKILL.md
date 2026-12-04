# Digital Gemology: gemstone and diamond cut library

Gemstone and diamond cuts: ray-traced brilliance, fire and sparkle in 26 gems, 3D and faceting files

Hosted MCP server `https://digitalgemology.com/mcp`, listed in the official MCP registry as `com.digitalgemology/cut-library`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the cut library** (`tools.cut_library_search_cuts.search`): Search Digital Gemology's gem cuts and Platonic solids by name, style, shape or use (for example 'square step cut', 'round brilliant for moissanite', 'historic cushion', 'pear'). Returns each match with its page, facets, size and price; get_cut gives the checkout links. Give a gemstone to add the cut's brilliance, fire and scintillation in that stone and to sort by them.
- **Best cuts for a gemstone** (`tools.cut_library_best_cuts_for_gemstone.get`): The top ten brilliants and the top ten jewelry cuts in one gemstone, ranked by brilliance, fire and scintillation added together, with the stone's optical constants.
- **List the gemstones** (`tools.cut_library_list_gemstones.get`): The 30 gemstones we score cuts in, with refractive index, critical angle, dispersion, hardness and specific gravity, and the three best cuts of each kind. An alias stone names the stone whose figures it shows (cut_scores_from).
- **Cut Performance Index scores** (`tools.cut_library_get_cut_scores.get`): Scores from the Digital Gemology Cut Performance Index for every cut we sell: overall, brilliance, fire, scintillation, tilt, symmetry, spread, shape-norm and leakage, ray traced separately in 26 gemstones (diamond, moissanite, cubic zirconia, ruby, sapphire, emerald, amethyst, topaz, spinel, demantoid, zircon, tourmaline, peridot, tanzanite, YAG, pyrope, almandine, spessartine, grossular, chrysoberyl, kunzite, iolite, morganite, GGG, strontium titanate and synthetic rutile), with each cut's place in its material. Filter by cut, category or material; with no filter, every row. Figures are unro
- **Recommend a cut** (`tools.cut_library_recommend_cut.get`): The best cuts in one gemstone for what matters to the buyer: overall light performance, brilliance, fire, scintillation (sparkle), spread (looks bigger for its weight), tilt (stays bright when tilted) or leakage (least light lost). Filter by family or outline. Returns a ranked short list with each cut's page and checkout links.
