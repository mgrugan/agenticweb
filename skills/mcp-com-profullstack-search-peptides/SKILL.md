# search-peptides

Peptide vendor/listing search (search.peptides.pit.world)

Hosted MCP server `https://search.peptides.pit.world/mcp`, listed in the official MCP registry as `com.profullstack/search-peptides`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Peptide Listings** (`search.search_peptides_search_listings.search`): Search every research-peptide listing (vendor × peptide × size) and rank by USD per mg, price, vendor verification score or size. Filter by lab testing, stock, payment method, where it ships from and more. Returns listings with the vendor verification score, Finnrick rating and lab-test flags, plus facet counts.
- **Search Peptide Vendors** (`search.search_peptides_search_vendors.search`): Search peptide vendors by verification score (default order; null = insufficient data or unscored, never guessed), Finnrick rating, lab pass rate, payment, where they ship from, how to order and how to contact them (email, phone, WhatsApp, Telegram, socials). Each vendor carries a contact card.
- **Get Scoring Rules** (`search.search_peptides_get_rules.get`): How the verification score is computed: what counts as a verifiable certificate, each component with its weight and rule, the scored/insufficient/unscored thresholds, and the latest score changes across vendors.
- **List Peptides** (`search.search_peptides_list_peptides.get`): Every peptide in the register with vendor and listing counts, lowest USD per mg and lab pass counts.
