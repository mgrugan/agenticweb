# Red Sea CZ

Red Sea marine aquariums, equipment and retail partners in Czechia, from the Czech distributor.

Hosted MCP server `https://red-sea.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/red-sea`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.red_sea_get_project_info.get`): Returns what Red Sea CZ is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.red_sea_get_important_links.get`): Returns the main public pages of Red Sea CZ with absolute URLs and short descriptions.
- **Modely akvárií** (`tools.red_sea_list_red_sea_aquariums.get`): Lists Red Sea aquarium models by series: cabinet colours, included ReefControl version, and volume or length where the site states them. The number in a model name is a model designation, not a verified volume.
- **Soli, přípravky, testy a technika** (`tools.red_sea_search_red_sea_products.search`): Searches Red Sea salts, supplements, coral nutrition, test kits, ReefBeat smart devices, ReefSense sensors and equipment by keyword (Czech or product name) or category. Returns up to 15 products.
- **Kde koupit** (`tools.red_sea_get_red_sea_partners.get`): Returns official Red Sea retail partners in Czechia with address, phone, e-mail, website and services. Can be limited to partners offering installation.
