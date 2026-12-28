# data.permits.performance.gov

Open data published by data.permits.performance.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.permits.performance.gov
- **API:** https://data.permits.performance.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on data.permits.performance.gov

`government.data_permits_perform_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.permits.performance.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_permits_perform_datasets.search",
  "inputs": {
    "domains": "data.permits.performance.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.permits.performance.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.permits.performance.gov/opensearch.xml

## Not used

- `/resource/mcm3-xbid.json`: failed live test: HTTP 503
- `/resource/mmij-mm9x.json`: failed live test: HTTP 503
- `/resource/yqhn-gasu.json`: failed live test: HTTP 503
- `/resource/962b-fy5p.json`: failed live test: timeout
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

