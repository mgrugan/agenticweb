# ESearchCy — Cyprus company search

Search Cyprus companies: status, registration date, registered office, officers count, documents.

Hosted MCP server `https://esearchcy.com/mcp`, listed in the official MCP registry as `com.esearchcy/esearchcy`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Cyprus companies** (`search.esearchcy_search_companies.search`): Find Cyprus companies and partnerships registered with the Registrar of Companies, by registration number (e.g. "HE 123456", "ΗΕ 123456", "S 1817") or by the start of the registered name (e.g. "BANK OF CYPRUS"). Returns name, number, status, registration date and the company page link. Includes struck-off and dissolved companies.
- **Documents and prices** (`search.esearchcy_get_documents_and_prices.get`): What ESearchCy can order from the Cyprus Registrar of Companies — the complete company file (every scanned document as PDF) and official certificates (incorporation, shareholders, directors and secretary, registered office, good standing, share capital, no winding-up, no charges, dissolution (striking off), memorandum and articles; apostille and signed & stamped copies as extras) — with prices, delivery times and how to order.
