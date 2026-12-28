# VibePartner

Helps indie developers get first customers and new creators earn their first money.

Hosted MCP server `https://vibepartner.app/va/mcp/public`, listed in the official MCP registry as `app.vibepartner/vibepartner`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search apps to promote** (`tools.vibepartner_search_offers.search`): Searches the VibePartner catalog of published apps, newest first, to help indie developers find first customers and new creators make first earnings. Each result is an app card: name, slug, short description, category, languages, price range in USD, buyer bonus, terms for creators and the app page URL. 'total' is the number of matches; an empty 'offers' list means nothing matches.
- **How VibePartner works** (`tools.vibepartner_how_it_works.get`): Returns short Markdown text about VibePartner: how a developer gets first customers, or how a new creator (partner) gets first earnings, with links to the site.
