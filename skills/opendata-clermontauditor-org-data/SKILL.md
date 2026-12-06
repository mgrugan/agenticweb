# opendata.clermontauditor.org

Open data published by opendata.clermontauditor.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://opendata.clermontauditor.org
- **API:** https://opendata.clermontauditor.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### TIF_TIRC

`government.opendata_clermontaud_top2.get` · `GET /resource/ufrn-dcnk.json` · passed 3/3 live tests, ~1358 ms

TIF data from 2006 to date; for TIRC informational purposes

Example:

```json
{
  "action": "government.opendata_clermontaud_top2.get",
  "inputs": {}
}
```

### Search the datasets published on opendata.clermontauditor.org

`government.opendata_clermontaud_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"opendata.clermontauditor.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_clermontaud_datasets.search",
  "inputs": {
    "domains": "opendata.clermontauditor.org",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.clermontauditor.org.
Forms found: 2 (2 search).
OpenSearch: https://opendata.clermontauditor.org/opensearch.xml

## Not used

- `/resource/sigi-4s3m.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

