# Drei Business

Drei Business: Kontakt, Standorte, Öffnungszeiten, Katalog, Preisvorschau einer Bestellung…

Hosted MCP server `https://drei-business.at/mcp`, listed in the official MCP registry as `at.drei-business/business-mobilfunk`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Betrieb: Kontakt, Standorte, Öffnungszeiten** (`tools.business_mobilfunk_get_business_info.get`): Name, Standorte mit Adresse und Telefon, Öffnungszeiten und Leistungen dieses Betriebs, wie auf der Website veröffentlicht.
- **Katalog** (`tools.business_mobilfunk_list_catalog.get`): Katalog des Shops mit stabiler productId/variantId, Kategorie, Beschreibung, Bild und Varianten. Händler-Shop: Preise erst nach Händler-Login, daher unitMinor null und priceVisibility "b2b_login_required" – nie ein erfundener Preis. Seitenweise über cursor/nextCursor.
- **Ganze Website als Text** (`tools.business_mobilfunk_content_full.get`): Der komplette Inhalt der Website, strukturiert nach Seiten und Abschnitten, mit Quellen (references) und Bildbeschreibungen. Zuerst die Änderungsliste (was wann dazukam, entfernt oder geändert wurde). Lange Antworten kommen in Teilen: nextCursor an cursor übergeben.
- **Zusammenfassung des Betriebs** (`tools.business_mobilfunk_content_summary.get`): Kurzfassung: Betrieb, Leistungen mit öffentlichen Preisen, Gebiet, Öffnungszeiten, Kontakt, dazu die Seitenliste mit Abschnitts-Kennungen. Zuerst die Änderungsliste.
