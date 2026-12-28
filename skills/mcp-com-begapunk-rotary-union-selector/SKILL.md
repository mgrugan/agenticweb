# Begapunk Rotary Union Selector

Find and compare pneumatic rotary unions, get CAD drawings and STEP files, and draft RFQs.

Hosted MCP server `https://www.begapunk.com/mcp`, listed in the official MCP registry as `com.begapunk/rotary-union-selector`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_supplier_profile** (`search.rotary_union_selecto_get_supplier_profile.get`): Return Begapunk legal entity identifiers (USCC, Customs code), factory address, business hours, commercial/warranty/testing policies, and verification portals.
- **search_rotary_unions** (`search.rotary_union_selecto_search_rotary_unions.search`): Filter Begapunk 23 standard rotary unions by medium, passages, pressure, speed, through-bore, radial envelope (OD or hex max width), seal principle, hybrid electrical leads, bulk price availability, port threads, or keywords. Routes hydraulic-oil / >5 MPa requests to custom hydraulic capability and warns on vacuum.
- **check_custom_capability** (`search.rotary_union_selecto_check_custom_capability.get`): Evaluate whether operating conditions fit standard catalog models, standard-model customization (MOQ 1), custom hydraulic oil (up to 30 MPa, 2-12 passages, <=30 calendar days), or require manual engineering review.
- **search_engineering_guides** (`search.rotary_union_selecto_search_engineering_guides.search`): Search Begapunk engineering selection guides, installation instructions, sealing technology articles, application pages, and clearance-seal overview in 5 locales.
- **prepare_rfq_brief** (`search.rotary_union_selecto_prepare_rfq_brief.get`): Read-only RFQ preparation helper: checks engineering conflicts, lists missing questions, builds a copy-ready technical brief, returns a #rfq= auto-fill contact.html URL (fragment only, not logged or indexed) and a mailtoUrl draft. Does NOT send email or persist PII.
