# opendata.fcc.gov

Open data published by opendata.fcc.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://opendata.fcc.gov
- **API:** https://opendata.fcc.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### CGB - Consumer Complaints Data

`government.opendata_fcc_data_top1.get` · `GET /resource/3xyp-aqkj.json` · passed 3/3 live tests, ~690 ms

Individual informal consumer complaint data detailing complaints filed with the Consumer Help Center beginning October 31, 2014. This data represents information selected by the consumer. The FCC does not verify the facts alleged in these complaints.

Example:

```json
{
  "action": "government.opendata_fcc_data_top1.get",
  "inputs": {}
}
```

### FCC ODN

`government.opendata_fcc_data_top2.get` · `GET /resource/g8i9-br5r.json` · passed 3/3 live tests, ~592 ms

ODN data format for https://opendata.fcc.gov/Wireline/Wa-Output/mmva-4v2s/data

Example:

```json
{
  "action": "government.opendata_fcc_data_top2.get",
  "inputs": {}
}
```

### CSRIC Best Practices

`government.opendata_fcc_data_top3.get` · `GET /resource/qb45-rw2t.json` · passed 3/3 live tests, ~2093 ms

The CSRIC Best Practices Search Tool allows you to search CSRIC's collection of Best Practices using a variety of criteria including Network Type, Industry Role, Keywords, Priority Levels, and BP Number. The Communications Security, Reliability and Interoperability Council's (CSRIC) mission is to provide recommendations to the FCC to ensure, among other things, optimal securit…

Example:

```json
{
  "action": "government.opendata_fcc_data_top3.get",
  "inputs": {}
}
```

### EAS 2.948 Listed Test Firms

`government.opendata_fcc_data_top4.get` · `GET /resource/naiy-peyd.json` · passed 3/3 live tests, ~321 ms

EAS (Equipment Authorization System). The following firms have submitted the information required by Section 2.948 of the FCC Rules for measuring devices subject to Certification under Parts 15 & 18, and have indicated that they are available to the public on a contract basis. This list is provided as a public service. IT IS YOUR RESPONSIBILITY TO SELECT A FIRM THAT IS CAPABLE…

Example:

```json
{
  "action": "government.opendata_fcc_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on opendata.fcc.gov

`government.opendata_fcc_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"opendata.fcc.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_fcc_data_datasets.search",
  "inputs": {
    "domains": "opendata.fcc.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on opendata.fcc.gov

`government.opendata_fcc_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1572 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"3xyp-aqkj"` |

Example:

```json
{
  "action": "government.opendata_fcc_data_rows.get",
  "inputs": {
    "dataset_id": "3xyp-aqkj"
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.fcc.gov.
Forms found: 2 (2 search).
OpenSearch: https://opendata.fcc.gov/opensearch.xml

