# DataMembership

Targeting options and live quotes for opted-in UK consumer data (age, homeowners, area).

Hosted MCP server `https://datamembership.com/mcp`, listed in the official MCP registry as `com.datamembership/uk-consumer-data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List targeting filters** (`data.uk_consumer_data_list_targeting_filters.get`): Lists every targeting filter available for DataMembership's opted-in UK consumer (B2C) data - e.g. living status, age bracket, household income, employment, property type, mortgage, energy and lifestyle filters - with the exact option values to pass to get_quote. Also the data recency choices and the Live Numbers Only option. No prices or record counts.
- **Price guide for an audience** (`data.uk_consumer_data_get_quote.get`): The price of a one-off file of opted-in UK consumer data for a volume (1,000 to 1,000,000 records) and a targeting choice, the same price the DataMembership website charges. Use list_targeting_filters first for the filter keys and option values. For planning and budgeting only - nothing is ordered or charged. Does not show how many records match.
- **About the data** (`data.uk_consumer_data_get_data_info.get`): Facts about DataMembership's UK consumer data: the fields on every record, where the data comes from, the proof of consent on every record, TPS/CTPS screening, data recency, delivery, and how each channel may be used. Use it to answer questions about sourcing, compliance or what a record contains.
