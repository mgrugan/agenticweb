# Handwriting AI

Text to realistic handwriting: exclusive multilingual fonts, realism variants, photo paper & LaTeX.

Hosted MCP server `https://handwriting-ai.com/mcp`, listed in the official MCP registry as `com.handwriting-ai/handwriting-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List & Filter Handwriting Fonts** (`tools.handwriting_mcp_list_handwriting_fonts.get`): Browse Handwriting AI's built-in library of exclusive real handwriting fonts and open-source styles across 13+ languages (English, German, Spanish, French, Italian, Portuguese, Turkish, Russian, Arabic, Hindi, Chinese, Japanese, Korean). Returns each font's style description, whether it is an exclusive real handwriting font with built-in letterform variants, supported languages, and a live preview link.
- **Get Realism Controls & Paper Options** (`tools.handwriting_mcp_get_realism_and_paper_option.get`): Inspect Handwriting AI's handwriting realism controls (built-in letterform variants / shuffle variation, natural stroke jitter, ink colors, page texture), 16 fixed paper styles, 14 page sizes, built-in photographed notebooks, custom photo paper upload, and support for handwritten LaTeX formulas, tables, images, and markup.
- **Prepare Text-to-Handwriting Converter Link** (`tools.handwriting_mcp_prepare_handwriting_document.get`): Analyze user text (including multi-language content, LaTeX math formulas, tables, lists, or letters), recommend the best exclusive real handwriting font and realism/paper setup, estimate page count, and return a pre-filled https://handwriting-ai.com/text-to-handwriting-converter URL ready for watermark-free JPEG, ZIP, or print-ready PDF export.
- **Plan Custom Photo Paper Setup** (`tools.handwriting_mcp_plan_custom_photo_paper.get`): Get practical shooting and setup guidance for writing realistic handwriting onto your own photographed notebook, lined sheet, or stationery card in Handwriting AI.
- **Build Printable Practice Worksheet Plan** (`tools.handwriting_mcp_build_practice_worksheet.get`): Plan printable handwriting, cursive, name tracing, letter tracing, or weekly spelling practice worksheet packets (with optional free answer keys) and get the matching Handwriting AI worksheet generator link.
