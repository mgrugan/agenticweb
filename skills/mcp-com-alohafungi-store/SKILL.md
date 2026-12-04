# Aloha Fungi

Functional mushroom shop (PL/EN): live catalog search, recommendations and checkout links.

Hosted MCP server `https://alohafungi.com/api/mcp`, listed in the official MCP registry as `com.alohafungi/store`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Poleć produkty wg celu** (`shopping.store_polec_produkty.get`): Rekomenduje produkty dopasowane do CELU klienta: sen, skupienie, energia, odpornosc, spokoj, dlugowiecznosc. Zwraca ZYWE dane z katalogu (tytul, handle, URL, cena od, dostepnosc) plus liste celow, ktore produkt obsluguje. To nie obietnica efektow — to os "po co" w jezyku klienta. Wyniki sa na poziomie produktu i maja ogolny adres produktu.
- **Raport rynku grzybów i badania partii** (`shopping.store_raport_rynku_grzybow.get`): Zwraca zweryfikowany raport o rynku grzybow funkcjonalnych Aloha Fungi: pochodzenie (uprawy gorskie bez pestycydow, standardy EU/USDA Organic, FSSC/ISO 22000, cGMP, HACCP, slady partii od farmera do sloika, program testow maltodekstryny), 6 tez produkcyjnych Yi (DER 100:10:1, Test 1 tony, nosniki 60%, Megazyme K-YBGL), 6 tabel porownawczych z proby 18 etykiet, 19 paszportow badan partii z PDF oraz FAQ. Dane nie zawieraja nazw dostawcow ani obietnic medycznych.
- **Recommend products by goal** (`shopping.store_recommend_products.get`): Recommends products matching a customer GOAL: sen, skupienie, energia, odpornosc, spokoj, dlugowiecznosc. Returns live catalog data (title, handle, URL, price from, availability) plus the goals each product serves. Not a health promise — this is the "why" axis in customer language. Results are product-level and contain the general product URL.
- **Functional mushroom market report & batch tests** (`shopping.store_get_market_report.get`): Returns Aloha Fungi verified market comparison data: origin & quality standards (pesticide-free mountain farms, EU/USDA Organic, FSSC/ISO 22000, cGMP, HACCP, farm-to-jar batch traceability, maltodextrin testing program), 6 factory reality findings (DER 100:10:1, 1-ton test, drying carriers, Megazyme K-YBGL), 6 Aloha vs market tables from the 18-label snapshot, 19 published batch passports with PDF links, and FAQ. Educational facts only, no supplier names.
