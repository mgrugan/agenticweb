# thedatazone.ca

Open data published by thedatazone.ca: search its datasets and read their rows.

- **Category:** government
- **Website:** https://www.thedatazone.ca
- **API:** https://www.thedatazone.ca
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Parcel Sales History

`government.thedatazone_ca_data_top2.get` · `GET /resource/6a95-ppg4.json` · passed 3/3 live tests, ~892 ms

Provides the address, GPS coordinates, sales date and sales price for all sales in Nova Scotia from July 2010 onwards. LIMITATION OF LIABILITY The data provided by Property Valuation Services Corporation (PVSC) for publication on this site is provided “as is”, and PVSC excludes all representations, warranties, obligations, and liabilities, whether express or implied, to the ma…

Example:

```json
{
  "action": "government.thedatazone_ca_data_top2.get",
  "inputs": {}
}
```

### Residential Dwelling Characteristics

`government.thedatazone_ca_data_top3.get` · `GET /resource/a859-xvcs.json` · passed 3/3 live tests, ~3019 ms

This dataset contains location, address and property characteristics for residential improved properties in Nova Scotia. *For users accessing data in this dataset related to number of dwellings or living units, note that where a parcel contains multiple living units, multiple records for a single assessment account represent total living units and are not cumulative; users of…

Example:

```json
{
  "action": "government.thedatazone_ca_data_top3.get",
  "inputs": {}
}
```

### Parcel Land Sizes

`government.thedatazone_ca_data_top4.get` · `GET /resource/wg22-3ric.json` · passed 3/3 live tests, ~5146 ms

This dataset contains all assessment account numbers and associated land sizes and civic addresses with geographic coordinates. Note: Only one civic address is displayed per property. There are properties with multiple civic addresses. LIMITATION OF LIABILITY The data provided by Property Valuation Services Corporation (PVSC) for publication on this site is provided “as is”, a…

Example:

```json
{
  "action": "government.thedatazone_ca_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on thedatazone.ca

`government.thedatazone_ca_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~80 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"www.thedatazone.ca"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.thedatazone_ca_data_datasets.search",
  "inputs": {
    "domains": "www.thedatazone.ca",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://www.thedatazone.ca.
Forms found: 2 (2 search).
OpenSearch: https://www.thedatazone.ca/opensearch.xml

## Not used

- `/resource/bt58-qu28.json`: failed live test: timeout
- `/resource/{dataset_id}.json`: failed live test: timeout

