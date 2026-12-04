# healthdata.tn.gov

Open data published by healthdata.tn.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://healthdata.tn.gov
- **API:** https://healthdata.tn.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Asthma-Related Emergency Department Visits Age-Adjusted Rates, 2020

`government.healthdata_tn_data_top1.get` · `GET /resource/izzm-m8ic.json` · passed 3/3 live tests, ~419 ms

This dataset describes the age-adjusted rate of emergency department visits for asthma in each county of Tennessee.

Example:

```json
{
  "action": "government.healthdata_tn_data_top1.get",
  "inputs": {}
}
```

### Nashville Air Quality

`government.healthdata_tn_data_top2.get` · `GET /resource/ryih-rhnf.json` · passed 3/3 live tests, ~564 ms

This dataset focuses on the air quality index and pollen count in the Nashville area. The air quality index metric and pollen count metrics are also stratified by the responsible pollutant (i.e. PM2., Ozone) and pollen type (i.e., grass, birch) respectively.

Example:

```json
{
  "action": "government.healthdata_tn_data_top2.get",
  "inputs": {}
}
```

### Tennessee Statewide Leading Causes of Death by Sex and Age Group 2019

`government.healthdata_tn_data_top3.get` · `GET /resource/ufk7-cemh.json` · passed 3/3 live tests, ~1154 ms

Tabulated counts and rates for leading causes of death among several age groups within the year 2019.

Example:

```json
{
  "action": "government.healthdata_tn_data_top3.get",
  "inputs": {}
}
```

### Live Births and General Fertility Rates per 1,000 Females Aged 15-44

`government.healthdata_tn_data_top4.get` · `GET /resource/66yt-dvkt.json` · passed 3/3 live tests, ~1907 ms

Tabulated live birth counts and general fertility rates of Tennessee residents within the year 2019.

Example:

```json
{
  "action": "government.healthdata_tn_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on healthdata.tn.gov

`government.healthdata_tn_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~755 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"healthdata.tn.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.healthdata_tn_data_datasets.search",
  "inputs": {
    "domains": "healthdata.tn.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on healthdata.tn.gov

`government.healthdata_tn_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1459 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"izzm-m8ic"` |

Example:

```json
{
  "action": "government.healthdata_tn_data_rows.get",
  "inputs": {
    "dataset_id": "izzm-m8ic"
  }
}
```

## Site map

Crawled 1 page(s) on https://healthdata.tn.gov.
Forms found: 2 (2 search).
OpenSearch: https://healthdata.tn.gov/opensearch.xml

