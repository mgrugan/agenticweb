# Online-Druck.biz (ODB) – Druckprodukte / Print products

Druckprodukte suchen, konfigurieren, bepreisen / Search, configure, price print products

Hosted MCP server `https://mcp.online-druck.biz`, listed in the official MCP registry as `biz.online-druck/druckprodukte`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Druckprodukte suchen / Search print products** (`shopping.druckprodukte_search_catalog.search`): Sucht Druckprodukte im Katalog von Online-Druck.biz (online-druck.biz, Online-Druck, ODB), z. B. Bücher, Broschüren, Flyer. Der Katalog ist deutsch, deutsche Anfragen treffen am besten; `language` "en" (wenn angeboten) nimmt englische Stoppwörter. Liefert 5 Treffer mit SKU, Titel, Beschreibung, Link, Bild und Ab-Preis (netto, inkl. Versand); weitere über cursor. Searches the catalog of Online-Druck.biz (online-druck.biz, Online-Druck, ODB), a German online print shop, e.g. books, brochures, flyers. The catalog is German, German queries match best; `language` "en" (if offered) uses English stop
- **Warengruppen auflisten / List categories** (`shopping.druckprodukte_list_categories.get`): Listet die Warengruppen (Kategorien) von Online-Druck.biz (online-druck.biz, Online-Druck, ODB) mit der Zahl der Produkte, die meisten zuerst, z. B. „Bücher“, „Hefte“, „Klappkarten“, „Kalender“. Mit query lässt sich nach einem Teil des Namens filtern. Die id einer Warengruppe ist die category_id für search_catalog und begrenzt eine Suche auf diese Warengruppe. Lists the categories of Online-Druck.biz (online-druck.biz, Online-Druck, ODB) with the number of products, best filled first, e.g. books, booklets, folded cards, calendars. query filters by part of the name. The id of a category is the 
