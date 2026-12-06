# data.cdc.gov

Open data published by data.cdc.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cdc.gov
- **API:** https://data.cdc.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Provisional COVID-19 Deaths by Sex and Age

`government.data_cdc_data_top1.get` · `GET /resource/9bhg-hcku.json` · passed 3/3 live tests, ~706 ms

Effective September 27, 2023, this dataset will no longer be updated. Similar data are accessible from wonder.cdc.gov. Deaths involving COVID-19, pneumonia, and influenza reported to NCHS by sex, age group, and jurisdiction of occurrence.

Example:

```json
{
  "action": "government.data_cdc_data_top1.get",
  "inputs": {}
}
```

### Provisional COVID-19 Deaths: Focus on Ages 0-18 Years

`government.data_cdc_data_top2.get` · `GET /resource/nr4s-juj3.json` · passed 3/3 live tests, ~158 ms

Effective June 28, 2023, this dataset will no longer be updated. Similar data are accessible from CDC WONDER (https://wonder.cdc.gov/mcd-icd10-provisional.html). Deaths involving coronavirus disease 2019 (COVID-19) with a focus on ages 0-18 years in the United States.

Example:

```json
{
  "action": "government.data_cdc_data_top2.get",
  "inputs": {}
}
```

### Conditions Contributing to COVID-19 Deaths, by State and Age, Provisional 202…

`government.data_cdc_data_top4.get` · `GET /resource/hk9y-quqm.json` · passed 3/3 live tests, ~367 ms

Effective September 27, 2023, this dataset will no longer be updated. Similar data are accessible from wonder.cdc.gov. This dataset shows health conditions and contributing causes mentioned in conjunction with deaths involving coronavirus disease 2019 (COVID-19) by age group and jurisdiction of occurrence. 2022 and 2023 data are provisional. Estimates for 2020 and 2021 are bas…

Example:

```json
{
  "action": "government.data_cdc_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.cdc.gov

`government.data_cdc_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cdc.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cdc_data_datasets.search",
  "inputs": {
    "domains": "data.cdc.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.cdc.gov

`government.data_cdc_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~502 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"9bhg-hcku"` |

Example:

```json
{
  "action": "government.data_cdc_data_rows.get",
  "inputs": {
    "dataset_id": "9bhg-hcku"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cdc.gov.
Forms found: 3 (3 search).
OpenSearch: https://data.cdc.gov/opensearch.xml

## Not used

- `/resource/vbim-akqf.json`: failed live test: unstable response shape

