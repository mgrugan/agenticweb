# data.brla.gov

Open data published by data.brla.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.brla.gov
- **API:** https://data.brla.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Baton Rouge Police Crime Incidents

`government.data_brla_data_top4.get` · `GET /resource/pbin-pcm7.json` · passed 3/3 live tests, ~442 ms

Crime incident reports beginning January 1, 2021. Includes records for all crimes such as burglaries (vehicle, residential and non-residential), robberies (individual and business), auto theft, homicides and other crimes against people, property and society that occurred within the City of Baton Rouge and responded to by the Baton Rouge Police Department. Please see the discla…

Example:

```json
{
  "action": "government.data_brla_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.brla.gov

`government.data_brla_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.brla.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_brla_data_datasets.search",
  "inputs": {
    "domains": "data.brla.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.brla.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.brla.gov/opensearch.xml

## Not used

- `/resource/fabb-cnnu.json`: failed live test: response exceeds 1000000 bytes
- `/resource/a4h4-zi7e.json`: failed live test: unstable response shape
- `/resource/2tu5-7kif.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

