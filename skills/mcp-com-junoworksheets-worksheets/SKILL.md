# Juno Worksheets

Custom printable worksheets for kids TK-8th grade, ordered by text. Info, samples, pricing.

Hosted MCP server `https://mcp.junoworksheets.com/mcp`, listed in the official MCP registry as `com.junoworksheets/worksheets`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What is Juno Worksheets?** (`tools.worksheets_describe_juno.get`): Explains Juno Worksheets: custom printable worksheet packs for kids TK-8th grade, ordered by text message. Returns what it does, how to start, what makes it different, pricing, privacy and links. Use when a parent or teacher wants personalized printable worksheets.
- **List sample Juno worksheet packs** (`tools.worksheets_list_sample_worksheets.get`): Lists public sample worksheet packs (title, grade, what's inside, preview image and PDF link). Optionally filter by grade.
- **Juno pricing** (`tools.worksheets_get_pricing.get`): Returns Juno Worksheets plans: 2 free packs a month for each kid (4 sheets each in the first month, then 2 sheets each), then $5/month per kid for 2 packs a week or $10/month per kid unlimited, both full packs. A teacher's class counts as one kid.
- **Start a Juno pack request** (`tools.worksheets_start_pack_request.get`): Builds the exact text message (and a tap-to-text sms: link) a parent or teacher sends to Juno to get a custom printable pack. Nothing is sent or stored by this tool; the person sends the text themselves from their phone. Do not pass names of children other than an optional first name, and never pass phone numbers or emails.
