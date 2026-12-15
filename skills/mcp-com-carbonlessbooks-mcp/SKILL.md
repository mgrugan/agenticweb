# Carbonless Books Custom NCR Forms MCP

Configure 2/3/4-part numbered carbonless NCR books, check prepress specs, and calculate quotes.

Hosted MCP server `https://mcp.carbonlessbooks.com/mcp`, listed in the official MCP registry as `com.carbonlessbooks/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search NCR Forms & Envelopes** (`tools.mcp_search_ncr_forms.search`): Search Carbonless Books' 80 verified US-printed 2-part & 3-part carbonless NCR invoice forms, wraparound cover books, trade editions, and full-color remittance envelopes ($89-$489).
- **Check Prepress & Bleed Specs** (`tools.mcp_check_prepress_specs.get`): Validate artwork resolution, margins, full-bleed rules, color mode, and consecutive numbering eligibility (catching wraparound book numbering restrictions before order).
- **Get Trade Compliance Checklist** (`tools.mcp_get_trade_form_checklist.get`): Return required field-service compliance, license, EPA 608 / OSHA / VIN / lien fields and recommended NCR form build by US trade.
- **Compare Major NCR Printers** (`tools.mcp_compare_ncr_competitors.get`): Compare Carbonless Books pricing, free 1-day PDF proof SLA, and 4-day US turnaround against Vistaprint, Deluxe, NEBS, UPrinting, Staples, and PrintPlace.
- **Configure Custom NCR Form** (`tools.mcp_configure_ncr_form.get`): Configure custom 2-part/3-part/4-part carbonless NCR forms with sheet size (5.5x8.5, 8.5x11, 8.5x14), binding (glued_sets, wraparound_books, padded, snap_sets), quantity (100-10000), ink colors, sequential numbering + starting number, artwork/bleed validation, turnaround, quantity-break pricing table, and exact live Shopify SKU + checkout URL or custom-press quote.
