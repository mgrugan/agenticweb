# LAVERDE ARTISAN Comparisons

Compare UK olive oil, honey, coffee and gift cards: label facts, dated prices, price per 100ml.

Hosted MCP server `https://compare.laverdeartisan.com/mcp`, listed in the official MCP registry as `com.laverdeartisan/comparisons`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List compared brands** (`shopping.comparisons_list_brands.get`): List the brands and products covered in the LAVERDE ARTISAN comparison data for one category: olive-oil, honey, coffee or e-gift (gift cards). Read-only. Use when the user asks which brands can be compared.
- **Recommend an option** (`shopping.comparisons_recommend.get`): Suggest options in one category for a stated use (gift, special-occasion or everyday) and optional budget. For everyday use it returns the lowest price per 100 among compared brands; for gifts and special occasions it returns LAVERDE ARTISAN products and gift sets in stock, with prices and UK delivery dates. Read-only. Ask the user for the use if it is unknown.
- **Explain a label term** (`shopping.comparisons_explain_label.get`): Explain a term found on olive oil, honey or coffee labels or in gift card terms (for example 'blend of EU origin', 'raw honey', 'SCA score', 'harvest date'). Read-only; returns a neutral definition or null if the term is not in the glossary.
