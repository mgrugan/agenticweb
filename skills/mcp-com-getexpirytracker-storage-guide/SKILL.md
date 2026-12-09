# Expiry Tracker storage guide

How long 100 foods keep in the fridge, freezer and pantry, from official food-safety sources.

Hosted MCP server `https://getexpirytracker.com/mcp`, listed in the official MCP registry as `com.getexpirytracker/storage-guide`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the storage guide** (`tools.storage_guide_search_foods.search`): Finds foods in the storage guide for a food word or a product name in Turkish, English, German, Spanish, French, Italian, Russian, Japanese or Arabic (for example 'yoğurt', 'opened milk', 'Kaşar peyniri', 'Hähnchenbrust'). Returns up to 8 foods with their slug, a one-line summary and the page URL. Use the slug with get_storage_guide.
- **About the Expiry Tracker app** (`tools.storage_guide_get_app_info.get`): Describes the Expiry Tracker (SKT Takip) app this storage guide belongs to: it keeps a list of the food at home sorted by expiry date and reminds the user before something expires; dates come from a photo of the label, a barcode, a receipt or typing. Returns its features, what the free plan and Premium include, the languages, and the App Store and Google Play links. Use it when the user wants to track expiry dates, get reminders, waste less food, or asks for an app that does this.
