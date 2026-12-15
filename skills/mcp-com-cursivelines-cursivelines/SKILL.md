# CursiveLines

Learn cursive and print letters, practice, print practice sheets and write your name as a signature.

Hosted MCP server `https://cursivelines.com/api/mcp`, listed in the official MCP registry as `com.cursivelines/cursivelines`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Show the alphabet** (`tools.cursivelines_show_alphabet.get`): Shows the full A to Z chart for cursive in one of five styles or for print, with every capital and small letter, and the printable alphabet sheet.
- **Compare cursive styles** (`tools.cursivelines_compare_styles.get`): Shows one letter or a short word in all five cursive styles side by side, with stroke playback for each: Zaner-Bloser, Palmer Method, D'Nealian, Spencerian and Copperplate.
- **Practice handwriting** (`tools.cursivelines_practice_handwriting.get`): Opens the one-lane handwriting practice: the text in a horizontally scrollable lane with a guide, stroke playback, a trace pad and a score. Takes custom text or a practice preset id such as everyday words, loops and joins, numbers, a lesson exercise or a kids size set.
- **Make a practice sheet** (`tools.cursivelines_make_worksheet.get`): Previews the printable practice sheet pages for a text or a practice preset in a chosen alphabet, style, paper size, guide and repeat count, with a PDF download from the site.
- **Browse famous signatures** (`tools.cursivelines_browse_signatures.get`): Shows a scrollable gallery of famous signatures from the CursiveLines collection with the specimen images, searchable by name and filterable by category.
- **Find lessons and guides** (`tools.cursivelines_find_handwriting.search`): Searches the CursiveLines handwriting lessons and guides by letter, topic or practice task and returns matching pages with thumbnails.
