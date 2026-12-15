# data.nola.gov

Open data published by data.nola.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.nola.gov
- **API:** https://data.nola.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Code Enforcement All Violations

`government.data_nola_data_top4.get` · `GET /resource/3ehi-je3s.json` · passed 3/3 live tests, ~409 ms

Code Enforcement All Violations.

Example:

```json
{
  "action": "government.data_nola_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.nola.gov

`government.data_nola_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.nola.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_nola_data_datasets.search",
  "inputs": {
    "domains": "data.nola.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.nola.gov.

## Not used

- `/resource/9mnw-mbde.json`: failed live test: response exceeds 1000000 bytes
- `/resource/rcm3-fn58.json`: failed live test: response exceeds 1000000 bytes
- `/resource/5fn8-vtui.json`: failed live test: fetch failed
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

