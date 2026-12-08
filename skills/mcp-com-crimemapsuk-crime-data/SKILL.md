# CrimeMapsUK

Published UK police street-crime figures by postcode district, with a page link and citation.

Hosted MCP server `https://crimemapsuk.com/mcp`, listed in the official MCP registry as `com.crimemapsuk/crime-data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rank postcode districts by published crime rate** (`tools.crime_data_area_rankings.get`): Postcode districts in England and Wales ranked by published street-crime records, anti-social behaviour included, per 1,000 Census 2021 residents. Each row has the rate, the counts behind it, and its page_url. These are published rates, not safety ratings.
- **How CrimeMapsUK builds its figures** (`tools.crime_data_methodology.get`): Notes on how CrimeMapsUK builds its figures: coverage, approximate locations, postcode assignment, rates, rankings, outcomes, and how to cite a page, with the methodology page_url.
