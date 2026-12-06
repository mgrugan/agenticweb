# health.data.ny.gov

Open data published by health.data.ny.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://health.data.ny.gov
- **API:** https://health.data.ny.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Medicaid Enrolled Provider Listing

`government.health_data_ny_data_top1.get` · `GET /resource/keti-qx5t.json` · passed 3/3 live tests, ~345 ms

Revalidation disclaimer : Because of the CMS mandate to revalidate all providers within two years, the next anticipated revalidation date is no longer accurate and has been removed from the Medicaid Enrolled Provider Listing. Providers must wait to receive a revalidation notification, via U.S.P.S. mail and email, during this two-year interim period, after which an accurate rev…

Example:

```json
{
  "action": "government.health_data_ny_data_top1.get",
  "inputs": {}
}
```

### New York State Statewide COVID-19 Testing (Archived)

`government.health_data_ny_data_top3.get` · `GET /resource/xdss-u53e.json` · passed 3/3 live tests, ~295 ms

Note: This dataset is no longer being updated as of September 1, 2023. This dataset includes information on the number of tests of individuals for COVID-19 infection performed in New York State beginning March 1, 2020, when the first case of COVID-19 was identified in the state. The primary goal of publishing this dataset is to provide users timely information about local dise…

Example:

```json
{
  "action": "government.health_data_ny_data_top3.get",
  "inputs": {}
}
```

### Genealogical Research Death Index: Beginning 1957

`government.health_data_ny_data_top4.get` · `GET /resource/vafa-pf2s.json` · passed 3/3 live tests, ~339 ms

The Genealogical Research Death Index assists individuals with locating New York State (NYS) death records that fall within defined genealogy years, exclusive of New York City recorded death records. This Index contains information on decedents, date of death, gender, age at death, and NYS file number that will allow the public to search for individuals on a variety of genealo…

Example:

```json
{
  "action": "government.health_data_ny_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on health.data.ny.gov

`government.health_data_ny_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"health.data.ny.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.health_data_ny_data_datasets.search",
  "inputs": {
    "domains": "health.data.ny.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on health.data.ny.gov

`government.health_data_ny_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~304 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"keti-qx5t"` |

Example:

```json
{
  "action": "government.health_data_ny_data_rows.get",
  "inputs": {
    "dataset_id": "keti-qx5t"
  }
}
```

## Site map

Crawled 1 page(s) on https://health.data.ny.gov.
Forms found: 2 (2 search).
OpenSearch: https://health.data.ny.gov/opensearch.xml

## Not used

- `/resource/cnih-y5dw.json`: failed live test: response exceeds 1000000 bytes

