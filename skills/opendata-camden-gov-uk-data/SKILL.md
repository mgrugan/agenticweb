# opendata.camden.gov.uk

Open data published by opendata.camden.gov.uk: search its datasets and read their rows.

- **Category:** government
- **Website:** https://opendata.camden.gov.uk
- **API:** https://opendata.camden.gov.uk
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on opendata.camden.gov.uk

`government.opendata_camden_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"opendata.camden.gov.uk"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_camden_data_datasets.search",
  "inputs": {
    "domains": "opendata.camden.gov.uk",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.camden.gov.uk.
Forms found: 2 (2 search).
OpenSearch: https://opendata.camden.gov.uk/opensearch.xml

## Not used

- `/resource/x43g-c2rf.json`: failed live test: response exceeds 1000000 bytes
- `/resource/tr8t-gqz7.json`: failed live test: response exceeds 1000000 bytes
- `/resource/2eiu-s2cw.json`: failed live test: response exceeds 1000000 bytes
- `/resource/g7pt-6m5r.json`: failed live test: timeout
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

