# data.cstx.gov

Open data published by data.cstx.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cstx.gov
- **API:** https://data.cstx.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Open Budget Revenue - Current Year Totals

`government.data_cstx_data_top1.get` · `GET /resource/geui-qkfe.json` · passed 3/3 live tests, ~190 ms

This dataset provides our current fiscal year's revenue budget and a transparent look at how we allocate public funds. There is also a total at the bottom of the dataset. Datasets will update every Friday by 11 p.m. (CST).

Example:

```json
{
  "action": "government.data_cstx_data_top1.get",
  "inputs": {}
}
```

### Permits - Master Dataset

`government.data_cstx_data_top2.get` · `GET /resource/hrbn-znt6.json` · passed 3/3 live tests, ~529 ms

All issued permits by the City of College Station since 1989.

Example:

```json
{
  "action": "government.data_cstx_data_top2.get",
  "inputs": {}
}
```

### Liquor Licenses

`government.data_cstx_data_top3.get` · `GET /resource/waq4-gs4m.json` · passed 3/3 live tests, ~274 ms

Example:

```json
{
  "action": "government.data_cstx_data_top3.get",
  "inputs": {}
}
```

### City of College Station Outstanding Debt Obligations (Tax backed and Business…

`government.data_cstx_data_top4.get` · `GET /resource/pmvh-ui33.json` · passed 3/3 live tests, ~145 ms

City of College Station Outstanding Debt Obligations (Tax backed and Business Debt)

Example:

```json
{
  "action": "government.data_cstx_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.cstx.gov

`government.data_cstx_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cstx.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cstx_data_datasets.search",
  "inputs": {
    "domains": "data.cstx.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.cstx.gov

`government.data_cstx_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"geui-qkfe"` |

Example:

```json
{
  "action": "government.data_cstx_data_rows.get",
  "inputs": {
    "dataset_id": "geui-qkfe"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cstx.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.cstx.gov/opensearch.xml

