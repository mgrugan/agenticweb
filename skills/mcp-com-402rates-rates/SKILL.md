# Rates by 402rates

Source-backed treasury data, settlement costs. Free instrument records and history.

Hosted MCP server `https://api.402rates.com/mcp/rates`, listed in the official MCP registry as `com.402rates/rates`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read dated Treasury access and settlement documentation** (`data.rates_read_rwa_access_evidence.get`): Free source-backed documentation of Treasury distribution and asset-settlement protocols. Distinguishes an announced access path from an identified fund and a protocol from a deployed fund integration. Unknown fund identity, investor access and liquidity remain explicit. No live quote, execution or eligibility determination.
- **Read observed Treasury changes since a saved cursor** (`data.rates_list_rwa_updates.get`): Free cursor-based Treasury change notices. Instrument scope retains version 1; market and access scopes use version 2 and independent cursors. Source dates and digests remain distinct from retrieval times. Up to 90-day retention subject to source permissions. No paid market values or reconstruction before the first baseline.
- **Compare a supplied USD Treasury return with a matching benchmark** (`data.rates_compare_rwa_benchmark.get`): Free arithmetic comparison of a saved measured USD instrument response and caller-supplied US Treasury total-return index levels with identical dates. Simple actual/365; 28-32 days. Input provenance is not verified. Spot rates, unmatched windows, quoted yields and other currencies are not comparable. The spread does not establish fees or causality.
- **Compare yield and divergence fields in two saved Treasury responses** (`data.rates_compare_rwa_snapshots.get`): Free comparison of two supplied 402rates Treasury snapshots: yield, issuer divergence, source identifiers, calculation windows and data availability. Reports numeric threshold crossings without assigning economic significance. No new data access, authentication of snapshots, historical reconstruction or automatic monitoring. Examples are synthetic.
- **List capabilities for Rates by 402rates** (`data.rates_list_capabilities.get`): Free capability and MCP tool catalogue for Rates by 402rates. Contains this product and shared service information only.
- **Get the manifest for Rates by 402rates** (`data.rates_get_manifest.get`): Free OpenAPI manifest for Rates by 402rates. Contains this product and shared service information only.
