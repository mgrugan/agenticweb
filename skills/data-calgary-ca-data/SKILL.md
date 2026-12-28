# data.calgary.ca

Open data published by data.calgary.ca: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.calgary.ca
- **API:** https://data.calgary.ca
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Traffic Incidents

`government.data_calgary_ca_data_top2.get` · `GET /resource/35ra-9556.json` · passed 3/3 live tests, ~2569 ms

This is an unofficial archive of traffic incidents within Calgary. Traffic incidents are traffic disruptions affecting traffic flow, such as traffic signal issues, hazardous road conditions, stalled vehicles, and unverified, unreported traffic collisions. This data is based off unrecorded imagery where traffic cameras are present. There may be gaps in the data due to system or…

Example:

```json
{
  "action": "government.data_calgary_ca_data_top2.get",
  "inputs": {}
}
```

### Calgary Business Licenses

`government.data_calgary_ca_data_top3.get` · `GET /resource/vdjc-pybd.json` · passed 3/3 live tests, ~1332 ms

This file includes the licensed businesses in the City of Calgary. Data fields include: Trade name, Business Location, Creation Date, Status, Licence Type and Community District of the business. All businesses created before October 7, 1994 reflect this date as their anniversary date. Not all business require a municipal licence but may still require licensing, permits or insp…

Example:

```json
{
  "action": "government.data_calgary_ca_data_top3.get",
  "inputs": {}
}
```

### Waste and Recycling Collection Schedule

`government.data_calgary_ca_data_top4.get` · `GET /resource/jq4t-b745.json` · passed 3/3 live tests, ~1540 ms

To look up your address, download a calendar, or get a reminder for your next pickup date, visit: Garbage, recycling and composting pickup schedule This dataset is a compilation of residential schedules for the entire city for black, blue and green bin collection. (Updated to include Summer and Winter Collection schedules). The posted schedule reflects regular collection dates…

Example:

```json
{
  "action": "government.data_calgary_ca_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.calgary.ca

`government.data_calgary_ca_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.calgary.ca"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_calgary_ca_data_datasets.search",
  "inputs": {
    "domains": "data.calgary.ca",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.calgary.ca.
Forms found: 2 (2 search).
OpenSearch: https://data.calgary.ca/opensearch.xml

## Not used

- `/resource/c2es-76ed.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

