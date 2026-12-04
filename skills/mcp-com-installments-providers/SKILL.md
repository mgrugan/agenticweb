# Installments.com providers

Read-only search of published U.S. installment, BNPL and personal loan provider data.

Hosted MCP server `https://installments.com/mcp`, listed in the official MCP registry as `com.installments/providers`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search providers** (`search.providers_search_providers.search`): List every provider in the Installments.com database whose published amount, term, type, state and credit-band ranges fit the given criteria. RECOMMENDED: pass legacy_ids=false (20 rows per page, smaller responses) and call list_flag_ids for complete flag id lists; the default *_ids lists are deprecated (sunset 2027-02-22). Returns count_line (the same header as the text, e.g. '165 of 217 providers meet these filters. ...') and compact rows: go_url (https://installments.com/go/<id>?src=mcp: the provider link, which goes through installments.com, counts the click and redirects to the provider's
- **List flagged provider ids** (`search.providers_list_flag_ids.get`): Return the complete flagged id lists for the same filters as search_providers, always complete across pages and always under the 19,500-byte cap. This is the dedicated replacement for the deprecated high_cost_ids, tribal_lender_ids, apr_max_unpublished_ids and apr_no_max_ids keys on search pages (those keys stay on search pages until 2027-02-22 when they fit). Omit flag to pack all four complete legacy lists on one page when they fit; if they do not, a *_ids key appears only for lists that are complete on this page, a paged slice (if any) is in ids, and you continue with start_flag=next_flag a
- **List states** (`search.providers_list_states.get`): List the USPS state codes (including DC) accepted by search_providers.
- **List product types and credit bands** (`search.providers_list_types.get`): List product type ids and credit-band ids accepted by search_providers. Do not send personal information.
