# FunkyJobs Stellensuche

Search current job listings in Switzerland on funkyjobs.ch and fetch a single listing by id.

Hosted MCP server `https://www.funkyjobs.ch/mcp`, listed in the official MCP registry as `ch.funkyjobs/jobs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Stellen suchen** (`search.jobs_search_jobs.search`): Sucht aktuelle Stelleninserate in der Schweiz auf funkyjobs.ch: Vollzeit, Teilzeit, Nebenjobs und Ferienjobs. Filtert nach Stichwort, Ort mit Umkreis, Pensum, Kategorie und Veröffentlichungsdatum. Liefert je Treffer Titel, Arbeitgeber, Ort, Pensum und den Link zum Inserat auf funkyjobs.ch. Gibt die 20 neuesten Treffer zurück; gibt es mehr, steht die ganze Trefferliste unter more_url.
