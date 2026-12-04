# hicscdata.hawaii.gov

Open data published by hicscdata.hawaii.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://hicscdata.hawaii.gov
- **API:** https://hicscdata.hawaii.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Campaign Contributions Received By Hawaii State and County Candidates From Ja…

`government.hicscdata_hawaii_dat_top1.get` · `GET /resource/jexd-xbcg.json` · passed 3/3 live tests, ~659 ms

The data set also includes searchable data from amended reports filed in the last ten years with transactions dated prior to January 1, 2015.

Example:

```json
{
  "action": "government.hicscdata_hawaii_dat_top1.get",
  "inputs": {}
}
```

### Expenditures Made By Hawaii State and County Candidates From January 1, 2015 …

`government.hicscdata_hawaii_dat_top2.get` · `GET /resource/3maa-4fgr.json` · passed 3/3 live tests, ~877 ms

The data set also includes searchable data from amended reports filed in the last ten years with transactions dated prior to January 1, 2015.

Example:

```json
{
  "action": "government.hicscdata_hawaii_dat_top2.get",
  "inputs": {}
}
```

### Campaign Contributions Made To Candidates By Hawaii Noncandidate Committees F…

`government.hicscdata_hawaii_dat_top3.get` · `GET /resource/6huc-dcuw.json` · passed 3/3 live tests, ~1711 ms

The data set also includes searchable data from amended reports filed in the last ten years with transactions dated prior to January 1, 2015.

Example:

```json
{
  "action": "government.hicscdata_hawaii_dat_top3.get",
  "inputs": {}
}
```

### Campaign Spending OE Ledger Dataset

`government.hicscdata_hawaii_dat_top4.get` · `GET /resource/bjzn-cicp.json` · passed 3/3 live tests, ~5667 ms

Example:

```json
{
  "action": "government.hicscdata_hawaii_dat_top4.get",
  "inputs": {}
}
```

### Search the datasets published on hicscdata.hawaii.gov

`government.hicscdata_hawaii_dat_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~800 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"hicscdata.hawaii.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.hicscdata_hawaii_dat_datasets.search",
  "inputs": {
    "domains": "hicscdata.hawaii.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on hicscdata.hawaii.gov

`government.hicscdata_hawaii_dat_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~991 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"jexd-xbcg"` |

Example:

```json
{
  "action": "government.hicscdata_hawaii_dat_rows.get",
  "inputs": {
    "dataset_id": "jexd-xbcg"
  }
}
```

## Site map

Crawled 1 page(s) on https://hicscdata.hawaii.gov.
Forms found: 2 (2 search).
OpenSearch: https://hicscdata.hawaii.gov/opensearch.xml

