# palletdimensions.com freight reference

Read-only freight data: pallet sizes, NMFC class, trailer and container fits, DIM weight, Ti×Hi.

Hosted MCP server `https://palletdimensions.com/mcp`, listed in the official MCP registry as `com.palletdimensions/freight-reference`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pallets that fit in a trailer** (`data.freight_reference_pallets_per_trailer.get`): How many pallets fit on the floor of a trailer, loaded straight, turned, as the best mix or as side-by-side pinwheel lanes, and stacked when loadHeight and stackable are given. Choose equipment from list_equipment and pallet from its ids, or give palletLength and palletWidth in inches for a custom size. weight is the weight of ONE pallet in pounds and is checked against the trailer payload.
- **List trailers and pallet ids** (`data.freight_reference_list_equipment.get`): Lists the trailers and pallet ids that pallets_per_trailer accepts, with the inside dimensions it loads against.
- **List published datasets** (`data.freight_reference_list_datasets.get`): Lists the published datasets with their ids, row counts and verified row counts. Use get_dataset to read one.
- **Read one dataset** (`data.freight_reference_get_dataset.get`): Returns the verified rows of one published dataset, with their sources. Unverified rows are never returned; the result says how many were left out.
