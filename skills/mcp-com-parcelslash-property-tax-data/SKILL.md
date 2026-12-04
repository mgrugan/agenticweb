# ParcelSlash US Property Tax Data

Read-only US property-tax benchmarks across 3,222 counties, 25 deadlines, cap math & R2 shards.

Hosted MCP server `https://parcelslash.com/mcp`, listed in the official MCP registry as `com.parcelslash/property-tax-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_county_benchmarks** (`data.property_tax_data_get_county_benchmarks.get`): Query k>=10 privacy-protected 2026 US county property tax appraisal-roll benchmarks and statewide expansion profiles (TX 254, FL 67, NY, NC, WA, CO, OH, IN; zero owner PII).
- **get_protest_deadlines** (`data.property_tax_data_get_protest_deadlines.get`): Retrieve 2026 county property-tax protest and appeal filing deadlines across covered US jurisdictions with official statutory citations and assessor URLs.
- **compare_flat_fee_vs_contingency** (`data.property_tax_data_compare_flat_fee_vs_continge.get`): Compare ParcelSlash flat-fee pricing ($79 Core, $129 Plus, $29/yr Watchdog, $137 3-yr; 0% contingency) against a percentage contingency tax-protest firm on a property valuation reduction.
- **calculate_homestead_cap** (`data.property_tax_data_calculate_homestead_cap.get`): Calculate statutory homestead assessment cap ceiling and excess unlawful assessment for TX (10%, Tex. Tax Code s. 23.23), FL (3%, Save Our Homes), CA (2%, Prop 13), or custom cap.
- **get_dataset_provenance** (`data.property_tax_data_get_dataset_provenance.get`): Return ParcelSlash open-data catalog provenance, audit manifest, Zenodo DOI 10.5281/zenodo.24617742, Hugging Face mirror, CC BY 4.0 license, and k>=10 privacy policy.
- **search_r2_shards** (`data.property_tax_data_search_r2_shards.search`): Search ParcelSlash live Cloudflare R2 open-data shards and statewide statutory roll coverage (254 TX, 67 FL, NY, NC, WA, CO, OH, IN) with zero owner PII.
