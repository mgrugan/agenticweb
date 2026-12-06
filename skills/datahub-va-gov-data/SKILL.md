# datahub.va.gov

Open data published by datahub.va.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://www.datahub.va.gov
- **API:** https://www.datahub.va.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### AES 2024 FEVS Percents

`government.datahub_va_data_top1.get` · `GET /resource/rdpw-mtbs.json` · passed 3/3 live tests, ~266 ms

VA All Employee Survey (AES) items also on Federal Employee Viewpoint Survey, reported as percents as required per Federal statute.

Example:

```json
{
  "action": "government.datahub_va_data_top1.get",
  "inputs": {}
}
```

### National Cemetery Administration - Gravesite Locator

`government.datahub_va_data_top2.get` · `GET /resource/3u66-fxug.json` · passed 3/3 live tests, ~278 ms

Data provided by the National Cemetery Administration for grave locations of Veterans and loved ones.

Example:

```json
{
  "action": "government.datahub_va_data_top2.get",
  "inputs": {}
}
```

### All Employee Survey (AES) 2022 - 2023

`government.datahub_va_data_top3.get` · `GET /resource/mqnc-hghc.json` · passed 3/3 live tests, ~342 ms

VA All Employee Survey (AES) data from the 2022 & 2023 AES administrations. Scores are provided at the station level and up, and the occupation level within hospitals.

Example:

```json
{
  "action": "government.datahub_va_data_top3.get",
  "inputs": {}
}
```

### Search the datasets published on datahub.va.gov

`government.datahub_va_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"www.datahub.va.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.datahub_va_data_datasets.search",
  "inputs": {
    "domains": "www.datahub.va.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on datahub.va.gov

`government.datahub_va_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~178 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"rdpw-mtbs"` |

Example:

```json
{
  "action": "government.datahub_va_data_rows.get",
  "inputs": {
    "dataset_id": "rdpw-mtbs"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.datahub.va.gov.
Forms found: 2 (2 search).

## Not used

- `/resource/gvvi-qbx9.json`: failed live test: response exceeds 1000000 bytes

