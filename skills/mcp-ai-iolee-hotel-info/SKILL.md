# IoleeAI – hotel information desk

Read-only facts on partner hotels: profile, rules, nearby places, official booking link.

Hosted MCP server `https://www.iolee.ai/mcp`, listed in the official MCP registry as `ai.iolee/hotel-info`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Elenco degli hotel Iolee** (`travel.hotel_info_elenco_hotel.get`): Elenca gli hotel pubblicati sullo sportello Iolee (nome, città, tipo e stelle e appartenenze quando documentate) con il loro identificativo da usare negli altri strumenti. Il campo stelle riporta valore, fonte e stato; se assente, la classificazione non è disponibile. Con un filtro (comune, regione o nome) restituisce anche le strutture non verificate che corrispondono, con soli dati pubblici.
