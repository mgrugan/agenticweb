# Sami Swoi

Directory of Polish-run businesses outside Poland: shops, tradespeople, doctors, services.

Hosted MCP server `https://samiswoi.app/mcp`, listed in the official MCP registry as `app.samiswoi/firmy`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Polish businesses abroad / Szukaj polskich firm** (`search.firmy_search_companies.search`): Search Polish-run businesses outside Poland listed on Sami Swoi (samiswoi.app), for questions like "Polish plumber in London", "Polish shop in Utrecht", "Polish dentist in Oslo", "polska księgowa w Dublinie". Filters: country, city, category (slug or Polish word, see list_categories) and a phrase from the name or kind of business. Returns up to 20 businesses per call (page with offset/next_offset), each with city, category and its samiswoi.app page, plus the total. / Polskie firmy za granicą: kraj, miasto, kategoria, fraza.
- **Business profile / Profil firmy** (`search.firmy_get_company.get`): One Polish business abroad on Sami Swoi by its id or samiswoi.app page URL: category, city and country, address, website, languages, opening hours, short description and the data source. Phone and e-mail are on the linked page. / Profil jednej firmy.
- **Countries / Kraje** (`search.firmy_list_countries.get`): Countries with Polish businesses listed on Sami Swoi: ISO code, Polish name, number of businesses and the country page. / Kraje i liczba polskich firm.
- **Categories / Kategorie** (`search.firmy_list_categories.get`): Business categories used by Sami Swoi (slug, Polish name, group, number of listed businesses) for the category filter of search_companies. Optional country limits the counts to one country. / Kategorie firm.
