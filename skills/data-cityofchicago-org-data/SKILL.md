# data.cityofchicago.org

Open data published by data.cityofchicago.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cityofchicago.org
- **API:** https://data.cityofchicago.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on data.cityofchicago.org

`government.data_cityofchicago_d_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~148 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cityofchicago.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cityofchicago_d_datasets.search",
  "inputs": {
    "domains": "data.cityofchicago.org",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cityofchicago.org.
Forms found: 2 (2 search).
OpenSearch: https://data.cityofchicago.org/opensearch.xml

## Not used

- `/resource/ydr8-5enu.json`: failed live test: HTTP 503
- `/resource/xzkq-xp2w.json`: failed live test: timeout
- `/resource/85ca-t3if.json`: failed live test: response exceeds 1000000 bytes
- `/resource/ijzp-q8t2.json`: failed live test: timeout
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

