# Andes Protocol

Public procurement for AI agents: Chile tenders and Compra Ágil, fit, buyer and supplier history.

Hosted MCP server `https://mcp.andesprotocol.com/mcp`, listed in the official MCP registry as `com.andesprotocol/tenders`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search public tenders** (`tools.tenders_search_tenders.search`): Use this first to find ChileCompra public tenders matching a need. Pass Spanish keywords for best results (e.g. 'firewall', 'notebook', 'ciberseguridad'). Returns only tenders still open for bids (set include_closed=true for history), ordered by match score and then the soonest closing date, each with tender_id, retrieved_at and source_url. Andes adds the synonyms Chilean buyers use (e.g. 'ciberseguridad' also finds 'seguridad informática', 'firewall', 'SOC'): audit.expanded_terms lists them and each result's matched_terms says which term hit. One concept per word is best; accents do not matte
- **Market signals** (`tools.tenders_market_signals.get`): Use this to understand a public procurement market before choosing where to bid: the largest awards, supplier concentration (top-3 share, HHI), fastest-growing categories, award versus estimate, single-bidder and direct-award shares, and live open Compras Ágiles with no quote yet, plus amount_anomalies: awards whose recorded amount is out of range (left out of totals, listed to verify at the source). Each signal has a neutral statement, its number, the change against the previous period, an implication for a supplier and suggested_next_calls. Pass category as a UNSPSC code ('42', '4213') or a 
