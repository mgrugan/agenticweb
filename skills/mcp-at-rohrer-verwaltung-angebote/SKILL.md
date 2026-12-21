# Rohrer Verwaltung GmbH

Rohrer Verwaltung, Steiermark: Wohnung, Praxisräume, Garagen live frei, Lkw-Kran, Anfrage senden

Hosted MCP server `https://rohrer-verwaltung.at/mcp`, listed in the official MCP registry as `at.rohrer-verwaltung/angebote`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Aktuelle Angebote auflisten** (`tools.angebote_angebote_auflisten.get`): Listet die aktuellen Angebote der Rohrer Verwaltung GmbH in der Steiermark (Österreich): Wohnung in Kapfenberg, Praxisräume für Physiotherapie in Trofaiach, möbliertes Arbeiterquartier für Monteure in Kapfenberg, Neubaugaragen in Feldkirchen bei Graz und St. Peter-Freienstein mit geprüftem Reservierungsstand, Lkw-Kran mit Kranführer ab Trofaiach und Ankauf von Liegenschaften. Kostenlos, nur lesend, keine Anmeldung.
- **Details zu einem Angebot** (`tools.angebote_angebot_details.get`): Alle Angaben zu einem Angebot: Preise (so wie veröffentlicht, nichts zusammengerechnet), Flächen, Ausstattung, Adresse, Bilder, Stand. Bei Garagen zusätzlich jede einzelne Garage mit Fläche, Miete und Status. Kostenlos, nur lesend.
- **Firmendaten und Kontakt** (`tools.angebote_firma_und_kontakt.get`): Firmendaten der Rohrer Verwaltung GmbH (vormals J+E Immobilien GmbH): Anschrift, Telefon, E-Mail, Firmenbuch, UID, LEI sowie Links zu Website, Impressum, Datenschutz und Angeboten. Kostenlos, nur lesend.
- **Mietkosten für einen Zeitraum berechnen** (`tools.angebote_mietkosten_berechnen.get`): Berechnet die veröffentlichten Monatskosten und den Vergleichsbetrag für ganze Monate. Für Garagen die Nummer am Standort angeben oder die Preisspanne aller Einheiten abrufen. Betriebskosten bei Garagen zusätzlich. Beim Arbeiterquartier ist eine Aufteilung auf bis zu vier Personen möglich. Kaution separat. Keine Reservierung oder Nachricht.
