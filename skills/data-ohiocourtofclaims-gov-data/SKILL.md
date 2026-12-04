# data.ohiocourtofclaims.gov

Open data published by data.ohiocourtofclaims.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.ohiocourtofclaims.gov
- **API:** https://data.ohiocourtofclaims.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Case Index Report

`government.data_ohiocourtofclai_top1.get` · `GET /resource/m2gq-jbvx.json` · passed 3/3 live tests, ~1939 ms

Example:

```json
{
  "action": "government.data_ohiocourtofclai_top1.get",
  "inputs": {}
}
```

### Public Records Cases - from EVENT LISTING

`government.data_ohiocourtofclai_top2.get` · `GET /resource/fxn9-cg25.json` · passed 3/3 live tests, ~1017 ms

Example:

```json
{
  "action": "government.data_ohiocourtofclai_top2.get",
  "inputs": {}
}
```

### Wrongful Imprisonment

`government.data_ohiocourtofclai_top3.get` · `GET /resource/c4kc-r72v.json` · passed 3/3 live tests, ~603 ms

Example:

```json
{
  "action": "government.data_ohiocourtofclai_top3.get",
  "inputs": {}
}
```

### Pending WI Cases

`government.data_ohiocourtofclai_top4.get` · `GET /resource/9gm2-xc4c.json` · passed 3/3 live tests, ~854 ms

Example:

```json
{
  "action": "government.data_ohiocourtofclai_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.ohiocourtofclaims.gov

`government.data_ohiocourtofclai_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~93 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.ohiocourtofclaims.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_ohiocourtofclai_datasets.search",
  "inputs": {
    "domains": "data.ohiocourtofclaims.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.ohiocourtofclaims.gov

`government.data_ohiocourtofclai_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~831 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"m2gq-jbvx"` |

Example:

```json
{
  "action": "government.data_ohiocourtofclai_rows.get",
  "inputs": {
    "dataset_id": "m2gq-jbvx"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.ohiocourtofclaims.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.ohiocourtofclaims.gov/opensearch.xml

