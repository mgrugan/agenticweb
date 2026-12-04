# dallasopendata.com

Open data published by dallasopendata.com: search its datasets and read their rows.

- **Category:** government
- **Website:** https://www.dallasopendata.com
- **API:** https://www.dallasopendata.com
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Dallas Police Active Calls

`government.dallasopendata_data_top1.get` · `GET /resource/9fxf-t2tr.json` · passed 3/3 live tests, ~118 ms

Due to technical issues the Active Calls dataset may experience intermittent delays in automated data refreshing. Staff is actively monitoring the situation. The calls listed here are only those where the element assigned to the call has arrived and is currently working the call. It does not include any calls for service, whether currently being worked or not, that are not rel…

Example:

```json
{
  "action": "government.dallasopendata_data_top1.get",
  "inputs": {}
}
```

### Police Arrests

`government.dallasopendata_data_top3.get` · `GET /resource/sdr7-6v3j.json` · passed 3/3 live tests, ~1700 ms

Example:

```json
{
  "action": "government.dallasopendata_data_top3.get",
  "inputs": {}
}
```

### Police Unknown Suspects

`government.dallasopendata_data_top4.get` · `GET /resource/jitt-qwwh.json` · passed 3/3 live tests, ~421 ms

Dallas Police Public Data - Unknown Suspects

Example:

```json
{
  "action": "government.dallasopendata_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on dallasopendata.com

`government.dallasopendata_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"www.dallasopendata.com"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.dallasopendata_data_datasets.search",
  "inputs": {
    "domains": "www.dallasopendata.com",
    "limit": 10
  }
}
```

### Get rows from any dataset on dallasopendata.com

`government.dallasopendata_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"9fxf-t2tr"` |

Example:

```json
{
  "action": "government.dallasopendata_data_rows.get",
  "inputs": {
    "dataset_id": "9fxf-t2tr"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.dallasopendata.com.
Forms found: 2 (2 search).
OpenSearch: https://www.dallasopendata.com/opensearch.xml

## Not used

- `/resource/qv6i-rri7.json`: failed live test: response exceeds 1000000 bytes

