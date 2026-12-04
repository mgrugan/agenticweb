# data.waterpointdata.org

Open data published by data.waterpointdata.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.waterpointdata.org
- **API:** https://data.waterpointdata.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Archived WPDx+

`government.data_waterpointdata_top3.get` · `GET /resource/9fd9-naek.json` · passed 3/3 live tests, ~1754 ms

Example:

```json
{
  "action": "government.data_waterpointdata_top3.get",
  "inputs": {}
}
```

### Uganda Data

`government.data_waterpointdata_top4.get` · `GET /resource/9pn9-g5u4.json` · passed 3/3 live tests, ~1038 ms

Example:

```json
{
  "action": "government.data_waterpointdata_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.waterpointdata.org

`government.data_waterpointdata_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~793 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.waterpointdata.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_waterpointdata_datasets.search",
  "inputs": {
    "domains": "data.waterpointdata.org",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.waterpointdata.org.
Forms found: 2 (2 search).
OpenSearch: https://data.waterpointdata.org/opensearch.xml

## Not used

- `/resource/jfkt-jmqa.json`: failed live test: response exceeds 1000000 bytes
- `/resource/eqje-vguj.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

