# Pelnora: Polish law and court rulings

Unofficial texts of selected Polish statutes as of a given day, and court rulings by provision.

Hosted MCP server `https://corpus.pelnora.app/mcp`, listed in the official MCP registry as `app.pelnora/corpus`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Wyszukiwanie aktów z tekstem** (`tools.corpus_list_acts.get`): Szuka aktów z tekstem w bazie Pelnory (bramki G1–G3) po fragmencie tytułu albo ELI; wielkość liter bez znaczenia (także polskie litery), bez odmiany wyrazów. Bez query: wszystkie (strony po 50, nextCursor). Ze stan: tylko akty, które mają tekst na ten dzień (wersja z validFrom ≤ stan < validTo), z coveredFrom; akt przed pokryciem nie jest na liście, akt uchylony przed tym dniem jest poza listą albo ma stan REPEALED. Licznik otherDocuments w rulings_for_provision liczy bez filtra stan.
- **Stan bazy Pelnory** (`tools.corpus_get_status.get`): Świeżość bazy (asOf.prawo: dzień bazy prawa, czyli ostatni udany przebieg prawa albo dzień ostatniej pełnej publikacji, jeśli późniejszy; ostatnia pełna publikacja prawa, pole fullPublication: OK / STALE po 48 h / UNKNOWN; najnowsze orzeczenie per typ sądu), liczby aktów per bramka i orzeczeń per typ sądu. unitTextUncertain: liczba przepisów z tekstem niepewnym (stan TEXT_UNCERTAIN), OK / STALE / PARTIAL (liczba niepełna) / UNKNOWN. coverage: per akt z tekstem coveredFrom (od tego dnia jest tekst; wcześniej NOT_COVERED), versions, currentFrom; ze stan także coveredOnDay (czy akt ma tekst na te
