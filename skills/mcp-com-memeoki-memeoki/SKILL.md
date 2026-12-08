# Memeoki

Make a funny meme reply for any situation: classic templates, fresh captions, 20+ languages. Free.

Hosted MCP server `https://memeoki.com/mcp`, listed in the official MCP registry as `com.memeoki/memeoki`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Trending memes** (`tools.memeoki_trending_memes.get`): Instant: today's most-shared Memeoki memes as finished images with share links. No AI call and no limit. Use it to show what's funny right now, to give someone a quick laugh, or to see what Memeoki makes before calling make_meme.
- **Find meme templates** (`tools.memeoki_search_templates.search`): Search 2000+ classic meme templates by name, nickname or idea ("drake", "distracted", "choice", "panic"). Returns each template's id, caption slots (with what goes in each), what the meme means, example captions and a blank image. Use before caption_template.
