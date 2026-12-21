# Healthspan Economy

Checked public record of longevity and preventive health: organizations, rules, trials, products.

Hosted MCP server `https://healthspaneconomy.com/mcp`, listed in the official MCP registry as `com.healthspaneconomy/atlas`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search organizations** (`tools.atlas_search_organizations.search`): Search the Healthspan Economy Atlas for organizations (longevity clinics, preventive health programs, women's health and femtech, integrative and functional medicine, health diagnostics). Filter by free text, country, city, region, area, modality or type. Returns name, location, area, a one-line description and the record URL. Not a ranking.
- **List modalities** (`tools.atlas_list_modalities.get`): List the published modalities (interventions such as NAD+ therapy, hyperbaric oxygen or full-body MRI) with their evidence tier: Well-evidenced, Emerging, Experimental or Limited evidence.
- **Search events** (`tools.atlas_search_events.search`): Search the events directory (conferences, scientific meetings and investor gatherings in the field). Upcoming events only unless include_past is true. Filter by text, country, city and date range (YYYY-MM-DD).
- **Search other records** (`tools.atlas_search_records.search`): Search the Atlas's other record types: institution (Institutions: research institutes, university longevity and ageing centres, societies and public research agencies.) regulation (Regulations: laws, rules and guidance that apply to the field, by country or region, with the regulator and the instrument quoted.) trial (Clinical trials: as registered in a public trial registry.) product (Products: tools for people, such as wearables, home tests and devices. What the maker says it measures, price as printed, and regulatory status from the regulator.) supplier (Suppliers: businesses whose customer
- **List reports and articles** (`tools.atlas_list_reports.get`): List Healthspan Economy's published research reports and Insights articles, with dates and URLs.
- **Search the Atlas** (`tools.atlas_search.search`): General search across every record type: organizations, modalities, events, institutions, regulations, trials, products, suppliers, training and funding rounds. Returns record ids and URLs.
