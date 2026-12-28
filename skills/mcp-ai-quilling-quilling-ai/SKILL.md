# Quilling.ai

Paper quilling patterns of names, flowers, cards or any figure, with a printable template.

Hosted MCP server `https://quilling.ai/api/mcp`, listed in the official MCP registry as `ai.quilling/quilling-ai`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Quilled name or letters** (`tools.quilling_ai_make_quilled_name.get`): Makes a paper quilling pattern of a name, word, initial or number: letter outlines on edge, filled with coils that touch. Returns the finished picture, its size, the strips to cut by colour, the steps, and a true-size template and strip list as PDF.
- **Quilled greeting card** (`tools.quilling_ai_make_quilled_card.get`): Makes a folded greeting card with a quilled picture and a printed greeting. Returns the finished card, the strips to cut by colour, the steps, and a PDF with the card to print and fold, the template and the strip list.
- **Quilled earrings** (`tools.quilling_ai_make_quilled_earrings.get`): Makes a pair of quilled paper earrings in one of 8 designs, the second a mirror of the first. Returns the finished picture, its size, the strips to cut by colour, the steps, and a true-size template and strip list as PDF.
- **Find quilling patterns** (`tools.quilling_ai_find_quilling_patterns.search`): Lists the website's drawn quilling patterns by subject, words, difficulty, amount of paper or the shapes a person can already roll. Each has its picture, pieces, strips, shapes and id.
