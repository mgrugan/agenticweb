# Portfolio MCP | Benjamin Nikolajew

Explore Benjamin Nikolajew's graphic design portfolio with natural language.

Hosted MCP server `https://mcp.nikolajewdesign.ca/mcp`, listed in the official MCP registry as `ca.nikolajewdesign/portfolio-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Music** (`tools.portfolio_mcp_get_music.get`): Returns a bounded first-party music catalog, a selected album or track, or one cryptographically selected random track. Catalog summaries include track durations and every shortest-track tie; album and track selections include direct audio URLs, production details, explicit AI-involvement declarations, microsite links, and citations.
- **List Portfolio Projects** (`tools.portfolio_mcp_list_portfolio_projects.get`): Returns 21 curated portfolio entries: 20 public design case studies plus SAE Engineering, with optional filters, visuals, and randomized discovery. Music is available through get_music.
- **Search Project Notes** (`tools.portfolio_mcp_search_project_notes.search`): Searches project narrative fields and returns ranked excerpts with citation URLs, visual highlights, and optional case-study signals.
- **Get Project Follow-up Detail** (`tools.portfolio_mcp_get_project_followup_detail.get`): Returns one best-matched project deep-dive for follow-up questions with focus highlights, visual context, and citation-backed signals.
- **Get Project Artwork Gallery** (`tools.portfolio_mcp_get_project_artwork_gallery.get`): Returns thumbnail plus 3-5 ranked artwork images for one named project or category by default, or up to three when limitProjects is supplied. Unanchored requests return a clarification rather than an arbitrary project.
- **Get Brand Kit** (`tools.portfolio_mcp_get_brand_kit.get`): Returns the first-party Nikolajew Design brand identity, original logos, colors, Stolzl typography, icons, and preview imagery for style decks, webpages, cards & documents. Includes one ZIP download for the complete brand asset set. Optionally filter to identity, logo, color, typography, icons, or imagery.
