# data.brla.gov

Open data published by data.brla.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.brla.gov
- **API:** https://data.brla.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on data.brla.gov

`government.data_brla_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~107 ms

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
- `/resource/pbin-pcm7.json`: failed live test: timeout
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

