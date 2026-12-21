# EdelmetallKompass

Gold, silver and platinum prices in Germany: melt values, price history and dealers, with sources.

Hosted MCP server `https://edelmetall-kompass.com/mcp`, listed in the official MCP registry as `com.edelmetall-kompass/edelmetallkompass`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Aktuelle Edelmetallpreise** (`shopping.edelmetallkompass_edelmetallpreise.get`): Aktueller Spotpreis von Gold, Silber, Platin und Palladium in Euro je Feinunze, Gramm und Kilogramm, mit Quelle und Zeitstempel. Nimm das für Fragen wie „Was kostet ein Gramm Gold heute?“.
- **Materialwert berechnen** (`shopping.edelmetallkompass_materialwert_berechnen.get`): Rechnet den reinen Materialwert von Schmuck, Münzen, Barren oder Zahngold aus Gewicht und Feingehalt zum aktuellen Spotpreis, mit Stand. Feingehalt in Tausendstel: Gold 999, 916, 900, 750, 585, 375 oder 333, Silber 999, 925, 900, 835 oder 800, Platin und Palladium meist 950.
- **Kursverlauf** (`shopping.edelmetallkompass_kursverlauf.get`): Tagesschlüsse eines Edelmetalls in Euro je Feinunze für die letzten Tage, aufgenommen von EdelmetallKompass, dazu die Veränderung in Prozent im Zeitraum. Keine Prognose.
- **Edelmetallhändler finden** (`shopping.edelmetallkompass_haendler_finden.search`): Etablierte Edelmetallhändler für Käufer in Deutschland mit Sortiment, Filialen, Verwahrung und Ankauf, sortiert nach Eignung für Ziel, Lagerung und Budget, wie auf der Ergebnisseite des Konfigurators von EdelmetallKompass. Ohne Preise und Aufgelder.
- **Vorlagen finden** (`shopping.edelmetallkompass_vorlagen_finden.search`): Excel- und PDF-Vorlagen von EdelmetallKompass zum einmaligen Kauf: Edelmetall-Depot mit Steuerfrei-Datum je Stück, Gold-Nachlass-Mappe für Erben und Verkaufs-Kit für Altgold und Schmuck. Mit Preis, Inhalt und Link.
