# PepEvolution Peptide Sources

Find where to buy peptides from vetted, COA-tested vendors and check if a peptide vendor is legit.

Hosted MCP server `https://pepevolution.com/mcp`, listed in the official MCP registry as `com.pepevolution/peptide-sources`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List verified peptide vendors** (`search.peptide_sources_list_verified_vendors.get`): Every PepEvolution-graded research-peptide vendor, sorted by PepScore desc. On a score tie the non-affiliate ranks first. Each entry carries grade + band, COA status, buy link, coupon, and is_affiliate.
