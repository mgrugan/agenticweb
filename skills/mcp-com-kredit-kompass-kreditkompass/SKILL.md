# KreditKompass

Compare loans, cards, accounts and savings rates in Germany, every rate with date and source.

Hosted MCP server `https://kredit-kompass.com/mcp`, listed in the official MCP registry as `com.kredit-kompass/kreditkompass`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Angebote vergleichen** (`tools.kreditkompass_angebote_vergleichen.get`): Anbieter in Deutschland nach Produktart, Betrag und SCHUFA-Lage, mit Ab-Effektivzins (Kredite, günstigster zuerst) oder Live-Zins (Tagesgeld, Festgeld, höchster zuerst), Betragsspanne, Stand, Beleg und Links zu Profil und persönlichem Vergleich.
- **Kreditzins-Index** (`tools.kreditkompass_kreditzins_index.get`): Monatlicher Effektivzins für neue Konsumentenkredite in Deutschland laut Deutscher Bundesbank und daneben der KreditKompass-Anfrageindex mit Median von Kreditbetrag und Laufzeit. Frei zitierbar mit Quellenangabe.
- **Finanzvorlagen finden** (`tools.kreditkompass_vorlagen_finden.search`): Excel- und PDF-Vorlagen von KreditKompass zum einmaligen Kauf, etwa Haushaltsbuch 2027, Nebenkosten-Check, Gebühren-Kit gegen zu hohe Kontogebühren, Notfallordner, Kredit-Vorbereitungsmappe und Selbstständigen-Kit. Mit Preis, Inhalt und Link.
- **Monatsrate berechnen** (`tools.kreditkompass_monatsrate_berechnen.get`): Rechnet Monatsrate, Gesamtkosten und Zinskosten eines Ratenkredits aus Betrag, Laufzeit und effektivem Jahreszins (Annuität, monatliche Zahlung).
