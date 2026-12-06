# Digital Gemology: gem identification and gemstone properties

Identify 36 gems by refractive index, birefringence, SG, pleochroism and spectrum; cut scores in 30

Hosted MCP server `https://digitalgemology.com/mcp/gems`, listed in the official MCP registry as `com.digitalgemology/gem-identification`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Gemstone properties** (`search.gem_identification_gem_properties.get`): Everything Digital Gemology has on one gemstone: refractive index (both rays for doubly refractive stones), birefringence, dispersion, specific gravity, hardness, crystal system, critical angle, what a refractometer, polariscope and dichroscope show, its pleochroic colors and the lines and bands a hand spectroscope shows, with links to the free tools. For the seven stones our tools model the values are the tools' own; for the others they are published reference values, with their sources. Also which stone's ray-traced cut scores apply to it (cut_scores_from, cut_scores_url), or why it has none
- **Absorption spectrum** (`search.gem_identification_absorption_spectrum.get`): What a hand spectroscope shows for one gemstone: each absorption line and band with its position in nanometres, its cause (for example Cr3+ in ruby) and what it looks like, from Digital Gemology's Spectroscope or, for the stones it does not model, published references.
