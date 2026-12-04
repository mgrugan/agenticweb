# data.sccgov.org

Open data published by data.sccgov.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.sccgov.org
- **API:** https://data.sccgov.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Crime Reports

`government.data_sccgov_data_top1.get` · `GET /resource/n9u6-aijz.json` · passed 3/3 live tests, ~1272 ms

Santa Clara County Sheriff's Office incident dataset

Example:

```json
{
  "action": "government.data_sccgov_data_top1.get",
  "inputs": {}
}
```

### Medical Examiner-Coroner, Full dataset

`government.data_sccgov_data_top2.get` · `GET /resource/s3fb-yrjp.json` · passed 3/3 live tests, ~649 ms

Note: This Dataset is updated nightly and contains all downloadable Medical Examiner-Coroner records, January 1, 2018 to current, related to deaths that occurred in the County of Santa Clara under the Medical Examiner-Coroner’s jurisdiction and those deaths reportable to the Medical Examiner-Coroner (non-jurisdictional cases/NJA) but in which the office did not assume jurisdic…

Example:

```json
{
  "action": "government.data_sccgov_data_top2.get",
  "inputs": {}
}
```

### County of Santa Clara Permitted Body Art Facilities and Permitted Body Art Pr…

`government.data_sccgov_data_top3.get` · `GET /resource/mqx2-w62f.json` · passed 3/3 live tests, ~1360 ms

Notes: Shaded records are Facilities. Data is refreshed nightly.

Example:

```json
{
  "action": "government.data_sccgov_data_top3.get",
  "inputs": {}
}
```

### Certified Healthy Nail Salons

`government.data_sccgov_data_top4.get` · `GET /resource/t4cm-2cgv.json` · passed 3/3 live tests, ~166 ms

A list of healthy nail salon program certified by the County of Santa Clara.

Example:

```json
{
  "action": "government.data_sccgov_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.sccgov.org

`government.data_sccgov_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.sccgov.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_sccgov_data_datasets.search",
  "inputs": {
    "domains": "data.sccgov.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.sccgov.org

`government.data_sccgov_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1159 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"n9u6-aijz"` |

Example:

```json
{
  "action": "government.data_sccgov_data_rows.get",
  "inputs": {
    "dataset_id": "n9u6-aijz"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.sccgov.org.
Forms found: 2 (2 search).
OpenSearch: https://data.sccgov.org/opensearch.xml

