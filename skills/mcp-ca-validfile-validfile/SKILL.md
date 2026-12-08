# ValidFile

Ad specs of each platform (Meta, TikTok, Display…) from its official pages; formats by size.

Hosted MCP server `https://validfile.ca/mcp`, listed in the official MCP registry as `ca.validfile/validfile`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List format guides** (`tools.validfile_list_format_guides.get`): The platforms ValidFile publishes a format guide for (La Presse, Bell Média, Meta, TikTok, LinkedIn, Display banners, Amazon…): for each, its `slug`, its name, how many formats it has, whether ValidFile's monthly check found every one of them on the platform's pages (`verified`, a sentence with its date, or null), and its `url` on validfile.ca. Use it to find the slug get_format_guide takes. Needs no key.
- **Find formats by size** (`tools.validfile_find_formats_by_size.search`): The formats, across every format guide ValidFile publishes, whose rules of size and ratio take this many pixels: for 300×250, the banners sold at that size, then the formats whose bounds or ratio it fits. For each: its guide's `slug`, the format's `label` and `kind`, how it fits (`fit`: `exact`, the size it is sold at or its double for sharp screens; `recommended`, the size its platform asks for; `accepted`, within its bounds or ratio; `warns`, taken with a warning), whether that fit is « à confirmer » (`toConfirm`: it rests on what only warns, on a format not yet confirmed on its official pag
