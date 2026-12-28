# Promenada

Fashion, shoes and accessories from Serbian online stores: search, verified deals, prices in RSD.

Hosted MCP server `https://promenada.app/mcp`, listed in the official MCP registry as `app.promenada/katalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pretraga proizvoda** (`search.katalog_search_products.search`): Pretražuje proizvode brendova u ponudi prodavnica u Srbiji (odeća, obuća, satovi, nakit, lepota, tehnika, kuća…). Upit je prirodnim rečima, na srpskom ili engleskom (npr. „crna kožna torba“, „muški sat do 20000“). Cene su u RSD. Svaki proizvod ima `url`: svoju stranicu na Promenadi, sa koje kupac ide u prodavnicu.
- **Brendovi** (`search.katalog_list_brands.get`): Brendovi koje Promenada ima u ponudi, sa kratkim opisom na srpskom i brojem proizvoda. Bez parametara: najveći brendovi; `query` traži po imenu; `category` daje najveće brendove u kategoriji.
- **Provereni popusti** (`search.katalog_list_deals.get`): Proizvodi na popustu, samo provereni: cena je stvarno pala u odnosu na najnižu cenu u 30 dana pre sniženja. Najveći popusti prvi, najviše 3 po brendu. Pokriva akcije, sniženja, popuste i rasprodaje.
- **Celo izdanje (autfit)** (`search.katalog_compose_outfit.get`): Slaže celo izdanje iz ponude: po jedan komad za svako mesto (npr. gornji deo, donji deo, obuća, jakna) koji se slažu po boji i zajedno staju u budžet. Pokriva autfit, kombinaciju i pitanje šta obući; ne pokriva pojedinačan proizvod. `outfit.url` je stranica celog izdanja na kojoj kupac može da zameni svaki komad.
- **Kategorije** (`search.katalog_list_categories.get`): Sve kategorije kataloga sa brojem proizvoda i linkom. Ključ kategorije je vrednost filtera `category`.
