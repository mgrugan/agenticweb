# Hunt Auto Group Texas: used car data

Read-only used-car data for Texas: NHTSA recalls and crash stars, EPA MPG, size by model year.

Hosted MCP server `https://texas.huntautogroup.com/api/mcp/`, listed in the official MCP registry as `com.huntautogroup.texas/data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List car models** (`data.data_list_models.get`): Car models this site has data for (Austin to San Antonio used-car buyers), with slug, category and years. Paginate with next_cursor.
- **List guides** (`data.data_list_guides.get`): Published guides, reviews and comparisons (Texas title, tax, inspection, auctions, best years), filtered by language, category or keywords.
- **Get contact options** (`data.data_get_contact_options.get`): How a person can reach Anthony Hunt for free used-car advice (WhatsApp, email or form). He does not sell cars.
