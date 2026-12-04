# data.wcad.org

Open data published by data.wcad.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.wcad.org
- **API:** https://data.wcad.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Agents of Record

`government.data_wcad_data_top2.get` · `GET /resource/rt65-q2b3.json` · passed 3/3 live tests, ~1040 ms

Accounts agents are assigned to.

Example:

```json
{
  "action": "government.data_wcad_data_top2.get",
  "inputs": {}
}
```

### Owner

`government.data_wcad_data_top3.get` · `GET /resource/bbia-wsxs.json` · passed 3/3 live tests, ~824 ms

Property Owner Information

Example:

```json
{
  "action": "government.data_wcad_data_top3.get",
  "inputs": {}
}
```

### Property - PropertyDataExport

`government.data_wcad_data_top4.get` · `GET /resource/ij43-xknu.json` · passed 3/3 live tests, ~352 ms

Example:

```json
{
  "action": "government.data_wcad_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.wcad.org

`government.data_wcad_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~650 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.wcad.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_wcad_data_datasets.search",
  "inputs": {
    "domains": "data.wcad.org",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.wcad.org.
Forms found: 2 (2 search).
OpenSearch: https://data.wcad.org/opensearch.xml

## Not used

- `/resource/an3x-cnmw.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

