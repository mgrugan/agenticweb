# Font Maker

Make a font in the chat: drawn, pixel or icon fonts, Cricut pen text, and a handwriting sheet.

Hosted MCP server `https://font-maker.app/api/mcp`, listed in the official MCP registry as `app.font-maker/font-maker-app`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Make a font** (`tools.font_maker_app_make_font.get`): Makes an installable font from letters drawn with a round pen. It starts from a complete alphabet (rounded sans, pen serif or script) and takes redrawn or added letters as pen strokes. Returns the font as TTF, OTF and WOFF2, with a drawing pad for every letter.
- **Make a pixel font** (`tools.font_maker_app_make_pixel_font.get`): Makes a pixel font on a 5x7, 8x8, 8x12 or 16x16 grid, with square pixels or LED dots. It starts from a complete 7-pixel alphabet and takes letters as rows of pixels. Returns TTF, OTF, WOFF2, a PNG sheet, BDF, an Adafruit GFX header and a C byte table.
- **Handwriting font template** (`tools.font_maker_app_make_handwriting_template.get`): Makes the printable sheet that turns handwriting into a font: one box for each character, with guide lines. Takes the characters, extra ones in any script, up to three versions of each small letter, the box size and the paper. Returns a PDF. A photo of the filled sheet becomes the font on font-maker.app.
- **Kerning game** (`tools.font_maker_app_play_kerning_game.get`): Opens a playable kerning game: the letters of a word are moved until the gaps look even, then compared with the type designer's own spacing for a score out of 100. There are three sets of ten words.
- **Compare font editors** (`tools.font_maker_app_compare_font_editors.get`): Lists the font programs that fit a job and a system, from 12 compared by Font Maker, such as FontForge, Glyphs, FontLab, FontCreator and BirdFont. Each has its price as the maker stated it, what it is best for, its limit and its file formats.
