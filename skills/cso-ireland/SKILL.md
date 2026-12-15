# Central Statistics Office Ireland

Official Irish statistics from the CSO: the consumer price index and any other published table.

- **Category:** finance
- **Website:** https://github.com/CSOIreland/PxStat/wiki/API-Cube-RESTful
- **API:** https://ws.cso.ie
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### All values of a statistics table

`finance.cso_ireland_data.get` · `GET /public/api.restful/PxStat.Data.Cube_API.ReadDataset/{table}/JSON-stat/2.0/en` · passed 3/3 live tests, ~747 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `table` | yes | string | `"CPM01"` |

Example:

```json
{
  "action": "finance.cso_ireland_data.get",
  "inputs": {
    "table": "CPM01"
  }
}
```

### What a table contains, without the values

`finance.cso_ireland_metadata.get` · `GET /public/api.restful/PxStat.Data.Cube_API.ReadMetadata/{table}/JSON-stat/2.0/en` · passed 3/3 live tests, ~1058 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `table` | yes | string | `"CPM01"` |

Example:

```json
{
  "action": "finance.cso_ireland_metadata.get",
  "inputs": {
    "table": "CPM01"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

