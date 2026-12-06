# Apartment24 – Furnished Rooms Switzerland

Search available furnished rooms and apartments in Switzerland by location, rent and move-in date.

Hosted MCP server `https://apartment24.ch/mcp.php`, listed in the official MCP registry as `ch.apartment24/zimmer`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Freie Objekte suchen** (`places.zimmer_search_listings.search`): Sucht aktuell freie Mietobjekte von Apartment24 (möblierte Zimmer, Wohnungen, Parkplätze, Lagerräume ...). Alle Filter sind optional. Liefert pro Objekt Adresse, Monatsmiete in CHF, frei ab, Grösse und den Link zur Objektseite. Ausstattung und Fotos sind nicht enthalten.
- **Kantone und Orte** (`places.zimmer_list_locations.get`): Alle Kantone und Orte, in denen Apartment24 aktuell freie Objekte hat, mit Anzahl.
