# Yonatan Gross (yonyon.ai)

Ask about Yonatan Gross, browse his projects, and book an intro call. No sign-in.

Hosted MCP server `https://yonyon.ai/api/mcp`, listed in the official MCP registry as `ai.yonyon/yonyon`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse projects** (`media.yonyon_browse_projects.get`): Use this when a user asks what Yonatan has built or wants to see one of his projects. Returns his portfolio projects, each with a name, a one-line description and a link. The optional query matches project names and their published descriptions. When nothing matches, the result carries a message: that is not a no, so ask the same question with ask_yonatan, which answers questions about a stack or a skill. Pass slug to open one project as a case study with its problem, solution and results.
- **List intro call slots** (`media.yonyon_list_intro_slots.get`): Use this when the booking view needs every open intro-call time. It returns the open start times of the next two weeks grouped by local day, with the server clock and the booking page link. For the app only: a model uses book_intro_call.
- **Read posts and guides** (`media.yonyon_read_posts.get`): Use this when a user wants to browse or read Yonatan's posts, guides and kits. Returns a list, or one post as Markdown with a slug. Guides and kits open on the site.
- **Explore offers** (`media.yonyon_explore_offers.get`): Use this when a user asks what they can buy or hire from Yonatan or what it costs. Returns descriptions, published prices and site links. It does not charge or book.
