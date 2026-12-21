# HelveCalc – Schweizer Rechner

Swiss calculators: working days, holidays by canton, salary, pillar 3a, budget, car costs.

Hosted MCP server `https://helvecalc.ch/mcp`, listed in the official MCP registry as `ch.helvecalc/rechner`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Arbeitstage-Rechner Schweiz** (`tools.rechner_helvecalc_arbeitstage.get`): Arbeitstage-Rechner Schweiz: Arbeitstage zwischen zwei Daten oder Datum nach N Arbeitstagen berechnen, mit den Feiertagen aller 26 Kantone. Schweizer Recht und Werte, Stand 2026-12-05. Alle Felder optional; fehlende Werte = Standard wie auf helvecalc.ch.
- **Brückentage- und Ferienplaner Schweiz** (`tools.rechner_helvecalc_brueckentage.get`): Brückentage- und Ferienplaner Schweiz: Ferientage mit Brückentagen optimal planen: für alle 26 Kantone, mit Teilzeit, bereits geplanten Ferien, Jahreskalender und Export in den Kalender. Schweizer Recht und Werte, Stand 2026-12-05. Alle Felder optional; fehlende Werte = Standard wie auf helvecalc.ch.
- **Ferienanspruch-Rechner Schweiz** (`tools.rechner_helvecalc_ferien.get`): Ferienanspruch-Rechner Schweiz: Ferientage pro rata bei Ein- und Austritt, Teilzeit und Kürzung berechnen, mit Ferienzuschlag für Stundenlohn. Schweizer Recht und Werte, Stand 2026-12-05. Alle Felder optional; fehlende Werte = Standard wie auf helvecalc.ch.
- **Kalenderwochen Schweiz** (`tools.rechner_helvecalc_kalenderwochen.get`): Kalenderwochen Schweiz: Kalenderwoche eines Datums nachschlagen und alle Kalenderwochen eines Jahres mit Montag, Sonntag, Feiertagen und Arbeitstagen Ihres Kantons. Schweizer Recht und Werte, Stand 2026-12-11. Alle Felder optional; fehlende Werte = Standard wie auf helvecalc.ch.
- **13. Monatslohn-Rechner Schweiz** (`tools.rechner_helvecalc_monatslohn13.get`): 13. Monatslohn-Rechner Schweiz: 13. Monatslohn pro rata bei Ein- oder Austritt berechnen, mit Lohnerhöhungen und drei Berechnungsmethoden. Dazu Jahreslohn mit 12 oder 13 Löhnen umrechnen. Schweizer Recht und Werte, Stand 2026-12-05. Alle Felder optional; fehlende Werte = Standard wie auf helvecalc.ch.
- **Stundenlohn-Rechner Schweiz** (`tools.rechner_helvecalc_stundenlohn.get`): Stundenlohn-Rechner Schweiz: Monatslohn in Stundenlohn umrechnen und umgekehrt, mit Ferienzuschlag (8.33 %, 10.64 %, 13.04 %), Feiertagsentschädigung und Anteil 13. Monatslohn. Schweizer Recht und Werte, Stand 2026-12-11. Alle Felder optional; fehlende Werte = Standard wie auf helvecalc.ch.
