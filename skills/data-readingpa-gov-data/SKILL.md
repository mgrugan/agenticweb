# data.readingpa.gov

Open data published by data.readingpa.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.readingpa.gov
- **API:** https://data.readingpa.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Customer Service Requests

`government.data_readingpa_data_top1.get` · `GET /resource/yfh4-xvs5.json` · passed 3/3 live tests, ~1137 ms

Example:

```json
{
  "action": "government.data_readingpa_data_top1.get",
  "inputs": {}
}
```

### City Budget

`government.data_readingpa_data_top2.get` · `GET /resource/wf3t-cihf.json` · passed 3/3 live tests, ~2206 ms

Example:

```json
{
  "action": "government.data_readingpa_data_top2.get",
  "inputs": {}
}
```

### Untitled layer

`government.data_readingpa_data_top4.get` · `GET /resource/nhkb-d5a4.json` · passed 3/3 live tests, ~159 ms

A list of all available public bike parking facilities in the City of Reading.

Example:

```json
{
  "action": "government.data_readingpa_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.readingpa.gov

`government.data_readingpa_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.readingpa.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_readingpa_data_datasets.search",
  "inputs": {
    "domains": "data.readingpa.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.readingpa.gov

`government.data_readingpa_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1037 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"yfh4-xvs5"` |

Example:

```json
{
  "action": "government.data_readingpa_data_rows.get",
  "inputs": {
    "dataset_id": "yfh4-xvs5"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.readingpa.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.readingpa.gov/opensearch.xml

## Not used

- `/resource/t8ya-wnzc.json`: failed live test: response exceeds 1000000 bytes

