# Bereshit Press — free illustrated Torah library

Free library of 6,277 Jewish books with English/Hebrew elucidation and 7,165 teaching illustrations.

Hosted MCP server `https://mcp.bereshitpress.com/mcp`, listed in the official MCP registry as `com.bereshitpress/bereshit-mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Bereshit Press library** (`tools.bereshit_mcp_search_library.search`): Search the open Bereshit Press library by title (English or Hebrew), author, or category. Common spelling variants work too (Berachos, Shabbos, Kesubos, Bava Metziah, Daf Yomi). Returns only open (free) books, each with its canonical Bereshit URL and a ready-to-use citation.
- **Get today's Daf Yomi from Bereshit Press** (`tools.bereshit_mcp_get_daf_yomi.get`): Returns the Daf Yomi for a date (YYYY-MM-DD; default today, America/New_York) with everything get_daf returns for it: English elucidation, Hebrew text, illustrations, canonical URL and citation.
- **Get this week's Torah portion (parsha)** (`tools.bereshit_mcp_get_this_week.get`): Returns the Torah portion (parsha) for the coming Shabbat from Hebcal — for today, or for the week of an optional date (YYYY-MM-DD) — with its name in English and Hebrew, the date, and the Bereshit Press URL of the Chumash book it is read from.
- **Search Bereshit Press (ChatGPT-compatible)** (`tools.bereshit_mcp_search.search`): Search the open Bereshit Press library. Returns results with id, title and canonical URL. Spelling variants (Berachos, Shabbos, Daf Yomi) work.
