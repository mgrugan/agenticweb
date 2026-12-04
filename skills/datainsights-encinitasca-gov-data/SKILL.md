# datainsights.encinitasca.gov

Open data published by datainsights.encinitasca.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://datainsights.encinitasca.gov
- **API:** https://datainsights.encinitasca.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Enterprise Service Requests

`government.datainsights_encinit_top1.get` · `GET /resource/62v4-sf7z.json` · passed 3/3 live tests, ~2159 ms

Data for all service requests including request type, department, location, status, description and dates. For analysis of MyEncinitas Service Request types, processing times and locations.

Example:

```json
{
  "action": "government.datainsights_encinit_top1.get",
  "inputs": {}
}
```

### MyEncinitas App Use Metrics

`government.datainsights_encinit_top2.get` · `GET /resource/tmka-rcvu.json` · passed 3/3 live tests, ~2790 ms

App Use Metrics from the MyEncinitas App

Example:

```json
{
  "action": "government.datainsights_encinit_top2.get",
  "inputs": {}
}
```

### Senate Bill 272

`government.datainsights_encinit_top3.get` · `GET /resource/nymn-hey2.json` · passed 3/3 live tests, ~1498 ms

As part of the California Public Records Act, Senate Bill 272 requires local agencies to create a catalog of enterprise systems utilized by the agency and disclose those systems for public consumption.

Example:

```json
{
  "action": "government.datainsights_encinit_top3.get",
  "inputs": {}
}
```

### PW Stormwater Management Division Metrics FY23-24

`government.datainsights_encinit_top4.get` · `GET /resource/ap2k-z4sp.json` · passed 3/3 live tests, ~1426 ms

This dataset includes key performance metrics for the City of Encinitas Public Works Stormwater Management Division during Fiscal Year 2023-2024. It includes inspection counts, discharge investigations, outfall monitoring, and structural BMP facility performance as part of the City's Clean Water Program.

Example:

```json
{
  "action": "government.datainsights_encinit_top4.get",
  "inputs": {}
}
```

### Search the datasets published on datainsights.encinitasca.gov

`government.datainsights_encinit_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"datainsights.encinitasca.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.datainsights_encinit_datasets.search",
  "inputs": {
    "domains": "datainsights.encinitasca.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on datainsights.encinitasca.gov

`government.datainsights_encinit_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~812 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"62v4-sf7z"` |

Example:

```json
{
  "action": "government.datainsights_encinit_rows.get",
  "inputs": {
    "dataset_id": "62v4-sf7z"
  }
}
```

## Site map

Crawled 1 page(s) on https://datainsights.encinitasca.gov.
Forms found: 2 (2 search).
OpenSearch: https://datainsights.encinitasca.gov/opensearch.xml

