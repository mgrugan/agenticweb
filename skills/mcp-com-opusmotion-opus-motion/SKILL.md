# Opus Motion

Make launch and promo videos in a brand from designed templates: search, draft, edit and preview.

Hosted MCP server `https://opusmotion.com/api/mcp`, listed in the official MCP registry as `com.opusmotion/opus-motion`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search video templates** (`search.opus_motion_search_templates.search`): Search the Opus Motion catalog of promo and launch video templates. Returns each template's id, title, description, tier and price, length, formats and example brands. Use it to find a template for someone's launch, product or brand video. Pro templates (every layer editable) are listed by list_pro_templates.
- **List Pro templates** (`search.opus_motion_list_pro_templates.get`): The Pro templates: designed videos in 16:9 and 9:16 whose every text, image and color an agent can change for a brand. Each lists its length and formats.
