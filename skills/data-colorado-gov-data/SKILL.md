# data.colorado.gov

Open data published by data.colorado.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.colorado.gov
- **API:** https://data.colorado.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Business Entities in Colorado

`government.data_colorado_data_top1.get` · `GET /resource/4ykn-tg5h.json` · passed 3/3 live tests, ~767 ms

Recent modifications in the data transformation process may result in data changes. Additional details about the changes can be found here: https://data.colorado.gov/stories/s/pbek-aaa3 Colorado Business Entities (corporations, LLCs, etc.) registered with the Colorado Department of State (CDOS) since 1864.

Example:

```json
{
  "action": "government.data_colorado_data_top1.get",
  "inputs": {}
}
```

### DWR Well Application Permit

`government.data_colorado_data_top2.get` · `GET /resource/wumm-7awb.json` · passed 3/3 live tests, ~565 ms

All well applications and permits issued.

Example:

```json
{
  "action": "government.data_colorado_data_top2.get",
  "inputs": {}
}
```

### Professional and Occupational Licenses in Colorado

`government.data_colorado_data_top3.get` · `GET /resource/7s5z-vewr.json` · passed 3/3 live tests, ~1491 ms

Professional and occupational license types in Colorado from the Department of Regulatory Agencies (DORA).

Example:

```json
{
  "action": "government.data_colorado_data_top3.get",
  "inputs": {}
}
```

### Colorado Licensed Child Care Facilities Report

`government.data_colorado_data_top4.get` · `GET /resource/a9rr-k8mu.json` · passed 3/3 live tests, ~610 ms

This dataset includes all non-24 hour licensed child care facilities in the State of Colorado. It is updated monthly, and is intended for public use. It includes CDEC-issued child care license numbers, legal business names as they appear in the licensing application, the types of service the programs provide, the physical location addresses of the programs as they appear in th…

Example:

```json
{
  "action": "government.data_colorado_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.colorado.gov

`government.data_colorado_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.colorado.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_colorado_data_datasets.search",
  "inputs": {
    "domains": "data.colorado.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.colorado.gov

`government.data_colorado_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~366 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"4ykn-tg5h"` |

Example:

```json
{
  "action": "government.data_colorado_data_rows.get",
  "inputs": {
    "dataset_id": "4ykn-tg5h"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.colorado.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.colorado.gov/opensearch.xml

