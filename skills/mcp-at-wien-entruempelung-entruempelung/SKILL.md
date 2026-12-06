# Wien Entrümpelung

Entrümpelung Wien: Leistungen, Richtwert, belegte Antworten zu Mistplatz und MA 46.

Hosted MCP server `https://wien-entruempelung.at/mcp`, listed in the official MCP registry as `at.wien-entruempelung/entruempelung`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Betrieb: Kontakt, Standorte, Öffnungszeiten** (`tools.entruempelung_get_business_info.get`): Name, Standorte mit Adresse und Telefon, Öffnungszeiten und Leistungen dieses Betriebs, wie auf der Website veröffentlicht.
- **Leistungen der Entrümpelung** (`tools.entruempelung_get_services.get`): The published clearance services with from-prices (ab), the same rows as the website. A from-price is not a fixed price. The ninth padded catalog name is omitted.
- **Richtwert einer Entrümpelung** (`tools.entruempelung_estimate_clearance.get`): Indicative euro range for a clearance job from the confirmed method. Not a fixed price. The fixed price follows the free viewing. If volume or confirmation is missing, quoted is false and no amount is returned. Do not calculate the range yourself.
- **Ganze Website als Text** (`tools.entruempelung_content_full.get`): Der komplette Inhalt der Website, strukturiert nach Seiten und Abschnitten, mit Quellen (references) und Bildbeschreibungen. Zuerst die Änderungsliste (was wann dazukam, entfernt oder geändert wurde). Lange Antworten kommen in Teilen: nextCursor an cursor übergeben.
- **Zusammenfassung des Betriebs** (`tools.entruempelung_content_summary.get`): Kurzfassung: Betrieb, Leistungen mit öffentlichen Preisen, Gebiet, Öffnungszeiten, Kontakt, dazu die Seitenliste mit Abschnitts-Kennungen. Zuerst die Änderungsliste.
