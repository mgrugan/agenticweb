# data.cdp.net

Open data published by data.cdp.net: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cdp.net
- **API:** https://data.cdp.net
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### 2021 Full Cities Dataset

`government.data_cdp_data_top1.get` · `GET /resource/6dea-3rud.json` · passed 3/3 live tests, ~1982 ms

PLEASE READ THE FOLLOWING INFORMATION This dataset contains all public responses to the CDP-ICLEI 2021 Cities questionnaire. All data included in the dataset is self reported by cities. The reporting platform remains open and the dataset is updated daily to reflect new submissions. Please note that this dataset exceeds the capacity for Excel. To export the data to Excel, the d…

Example:

```json
{
  "action": "government.data_cdp_data_top1.get",
  "inputs": {}
}
```

### 2020 - Full Cities Dataset

`government.data_cdp_data_top2.get` · `GET /resource/eja6-zden.json` · passed 3/3 live tests, ~615 ms

This data is collected through the CDP-ICLEI Unified Reporting System. When using this data, please cite both organisations using the following wording: ‘This data was collected in partnership by CDP and ICLEI - Local Governments for Sustainability’. This dataset contains the full responses of publicly disclosing cities in 2020. To view the complete cities 2020 questionnaire g…

Example:

```json
{
  "action": "government.data_cdp_data_top2.get",
  "inputs": {}
}
```

### 2018 - 2019 Full Cities Dataset

`government.data_cdp_data_top3.get` · `GET /resource/vzxs-ejjs.json` · passed 3/3 live tests, ~626 ms

This data is collected through the CDP-ICLEI Unified Reporting System. When using this data, please cite both organisations using the following wording: ‘This data was collected in partnership by CDP and ICLEI - Local Governments for Sustainability’. This dataset contains the full responses of publicly disclosing cities in 2018 and 2019.

Example:

```json
{
  "action": "government.data_cdp_data_top3.get",
  "inputs": {}
}
```

### 2013 - Global 500 Emissions and Response Status

`government.data_cdp_data_top4.get` · `GET /resource/marp-zazk.json` · passed 3/3 live tests, ~381 ms

Scope 1 and 2 emissions from 482 of the largest 500 companies in the world by market capitalization. Also contains CDP response status. The dataset includes information on a company's sector, country and response status as well as the ticker symbol and ISIN number. For disclosing companies, information includes CDP Disclosure and Performance scores. To access more complete and…

Example:

```json
{
  "action": "government.data_cdp_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.cdp.net

`government.data_cdp_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~1318 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cdp.net"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cdp_data_datasets.search",
  "inputs": {
    "domains": "data.cdp.net",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.cdp.net

`government.data_cdp_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~607 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"6dea-3rud"` |

Example:

```json
{
  "action": "government.data_cdp_data_rows.get",
  "inputs": {
    "dataset_id": "6dea-3rud"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cdp.net.
Forms found: 2 (2 search).
OpenSearch: https://data.cdp.net/opensearch.xml

