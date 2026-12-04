# Astrolog

Birth charts, today's sky and transits computed from NASA JPL ephemerides, not from memory.

Hosted MCP server `https://astrolog-app.com/mcp`, listed in the official MCP registry as `com.astrolog-app/astrolog`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Astrolog features** (`tools.astrolog_search_astrolog_features.search`): Find matching public Astrolog or Mi Astrologa pages for a user request. Returns canonical free-tool links and short descriptions, never product, purchase or checkout links. Use this before rendering the launch widget.
- **Render Astrolog launchpad** (`tools.astrolog_render_astrolog_features.get`): Render an interactive Astrolog launch widget for the selected public features. It opens ordinary free-tool pages and contains no product, purchase or checkout actions. Call search_astrolog_features first when you need to inspect or refine the matching results.
- **Resolve a birthplace** (`tools.astrolog_resolve_birthplace.get`): Turn a place name into the exact latitude, longitude and IANA timezone needed by compute_natal_chart and compute_transits, using Astrolog's own database of ~100,000 cities. ALWAYS call this instead of supplying coordinates or a timezone from memory: the timezone determines the Ascendant and every house cusp, so a plausible but wrong zone produces a confidently wrong chart. Returns several candidates when a name is ambiguous (there are many Springfields, and a Paris in Texas) — show them to the user and let them choose rather than picking one. Returns an empty list when nothing matches, in whic
- **Today's sky** (`tools.astrolog_sky_today.get`): Get what the sky is actually doing right now, computed from NASA JPL DE440S ephemerides with Skyfield: current geocentric longitude, sign and degree for every planet plus Chiron and the Mean Node, the real Moon phase and illumination, which planets are retrograde at this moment, and the aspects currently in orb with their exact orbs. Needs no birth data. Use this for "what is happening astrologically today" questions instead of answering from memory.
