# Porsche Service Calculator (Garage Kuhn)

Porsche service plans, workshop appointments and quotes at Garage Kuhn, Porsche specialist.

Hosted MCP server `https://servicekuhn.ch/wp-json/kuhn-sr/v1/mcp`, listed in the official MCP registry as `ch.servicekuhn/service-rechner`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Porsche-Wartungspläne im Service-Rechner der Garage Kuhn** (`tools.service_rechner_porsche_wartungsplaene.get`): Listet die Porsche-Wartungspläne, mit denen der Service-Rechner der Garage Kuhn AG rechnet: Plan-ID, Baureihen, Zeitraum, Herausgeber (Porsche Schweiz oder Deutschland), Generation und Varianten mit Nummer. Optional nach Baureihe filtern. Lists the Porsche maintenance plans used by the Garage Kuhn service calculator.
- **Porsche-Wartungspläne suchen** (`tools.service_rechner_search.search`): Sucht Porsche-Wartungspläne der Garage Kuhn nach Modell oder Baureihe (z. B. «997», «Macan 2016», «Cayman GT4»). Stehen km und 1. Inverkehrsetzung in der Anfrage («997 Carrera, 96000 km, 03.2009»), kommt zuerst die fertige Berechnung. Treffer mit fetch abrufen. Searches Porsche maintenance plans by model; with mileage and first registration in the query it returns a ready calculation first. Use fetch for the full text.
- **Freie Werkstatttermine der Garage Kuhn** (`tools.service_rechner_termin_freie_zeiten.get`): Liefert die freien Termine (30 Minuten Annahme) in der Werkstatt der Garage Kuhn AG in Thalwil, Porsche-Spezialist seit 1955, Service auch für VW, Audi, Skoda und weitere Marken. Montag bis Freitag 07:30 bis 12:00 und 13:00 bis 18:30, von morgen bis drei Wochen voraus, ohne Feiertage und Betriebsferien. Optional nach Zeitraum und Tageszeit eingrenzen. Dazu die Leistungen mit Termin und die Leistungen mit Offerte. Returns free workshop appointments (Mon to Fri) at Garage Kuhn AG, Porsche specialist, for the next three weeks.
