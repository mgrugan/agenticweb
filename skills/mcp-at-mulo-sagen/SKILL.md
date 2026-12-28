# Sagen der Karawanken

Legends of Carinthia and Slovenia with sources, the Twelve Nights and a daily puzzle (MCP App)

Hosted MCP server `https://mulo.at/mcp/`, listed in the official MCP registry as `at.mulo/sagen`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Sagen suchen** (`tools.sagen_sagen_suchen.get`): Sucht in den Sagen aus Kärnten und Slowenien (Schratt, Wilde Jagd, Pechtra, Krampus, Zlatorog, Lindwurm, Kralj Matjaž, Martin Krpan …) nach Name, Gestalt oder Ort. Ohne Suchwort: alle Sagen.
- **Raunacht heute** (`tools.sagen_raunacht_heute.get`): Welche der zwölf Raunächte (25. Dezember bis 6. Jänner) heute ist, welche Sagengestalt in dieser Nacht umgeht und wo man sie im Spiel Raunachtgeister trifft. Außerhalb der Raunächte: wie lange es noch dauert.
- **Raunacht-Abenteuer beginnen** (`tools.sagen_raunacht_abenteuer.get`): Startet ein kurzes Textabenteuer: eine Raunacht in Kärnten, von Sagenort zu Sagenort und heim nach St. Jakob vor der Morgenglocke. Der Assistent erzählt als Spielleitung, der Server liefert Begegnungen aus echten Sagen (Wilde Jagd, Schratt, Škopnjak, Pehtra baba …), würfelt und zählt die Lichter. Erst ohne gegenstaende aufrufen (liefert die Auswahl), dann mit den zwei gewählten.
- **Spiele von mulo.at** (`tools.sagen_spiele.get`): Die kostenlosen Browserspiele von mulo.at mit Links: Tower Defense mit Sagen, Handel über die Alpen und Juppa, Grabenkrieg-Strategie in einem erfundenen Krieg. Free browser games: tower defense, trade, trench warfare strategy.
- **Sagenwache spielen** (`tools.sagen_sagenwache.get`): Startet das tägliche Rätsel Sagenwache direkt im Chat: Eine Sage des Tages, zehn Gestalten kommen einen Weg herunter, der Nutzer stellt fünf Wächter (Schütze, Feuer, Glocke) so auf, dass keine durchkommt. Für alle am selben Tag gleich.
