# opendata.rdw.nl

Open data published by opendata.rdw.nl: search its datasets and read their rows.

- **Category:** government
- **Website:** https://opendata.rdw.nl
- **API:** https://opendata.rdw.nl
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Open Data RDW: Geconstateerde Gebreken

`government.opendata_rdw_nl_data_top1.get` · `GET /resource/a34c-vvps.json` · passed 3/3 live tests, ~401 ms

In deze set zijn op kenteken niveau geconstateerde gebreken opgenomen.

Example:

```json
{
  "action": "government.opendata_rdw_nl_data_top1.get",
  "inputs": {}
}
```

### Open Data RDW: Gebreken

`government.opendata_rdw_nl_data_top2.get` · `GET /resource/hx2c-gt7k.json` · passed 3/3 live tests, ~1276 ms

Gebreken die bij een voertuig kunnen voorkomen zijn in deze dataset opgenomen.

Example:

```json
{
  "action": "government.opendata_rdw_nl_data_top2.get",
  "inputs": {}
}
```

### Open Data RDW: Gekentekende_voertuigen_brandstof

`government.opendata_rdw_nl_data_top4.get` · `GET /resource/8ys7-d773.json` · passed 3/3 live tests, ~435 ms

Example:

```json
{
  "action": "government.opendata_rdw_nl_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on opendata.rdw.nl

`government.opendata_rdw_nl_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~573 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"opendata.rdw.nl"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_rdw_nl_data_datasets.search",
  "inputs": {
    "domains": "opendata.rdw.nl",
    "limit": 10
  }
}
```

### Get rows from any dataset on opendata.rdw.nl

`government.opendata_rdw_nl_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~987 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"a34c-vvps"` |

Example:

```json
{
  "action": "government.opendata_rdw_nl_data_rows.get",
  "inputs": {
    "dataset_id": "a34c-vvps"
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.rdw.nl.
Forms found: 2 (2 search).
OpenSearch: https://opendata.rdw.nl/opensearch.xml

## Not used

- `/resource/m9d7-ebf2.json`: failed live test: response exceeds 1000000 bytes

