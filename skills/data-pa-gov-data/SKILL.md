# data.pa.gov

Open data published by data.pa.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.pa.gov
- **API:** https://data.pa.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### 2020 General Election Mail Ballot Requests Department of State NO FURTHER UPD…

`government.data_pa_data_top1.get` · `GET /resource/mcba-yywm.json` · passed 3/3 live tests, ~578 ms

The dataset describes a current state of mail ballot requests for the 2020 General Election. It’s a snapshot in time of the current volume of ballot requests across the Commonwealth. The reason some birth dates will display as 1/1/1800 is due to confidentiality reasons of the registered voters. Usually this is for victims of domestic violence. The following are considered UOCA…

Example:

```json
{
  "action": "government.data_pa_data_top1.get",
  "inputs": {}
}
```

### COVID-19 Aggregate Cases Health

`government.data_pa_data_top2.get` · `GET /resource/j72v-r42c.json` · passed 3/3 live tests, ~642 ms

Weekly updates have finished with the June 28th update. Some information may be found here: https://covid.cdc.gov/covid-data-tracker/#maps_new-admissions-rate-state This dataset contains aggregate COVID-19 case counts and rates by date of first report for all counties in Pennsylvania and for the state as a whole. Counts include both confirmed and probable cases as defined by t…

Example:

```json
{
  "action": "government.data_pa_data_top2.get",
  "inputs": {}
}
```

### COVID-19 Retail Pharmacy Partners Vaccine Allocation Current Health

`government.data_pa_data_top3.get` · `GET /resource/vxbs-jbjq.json` · passed 3/3 live tests, ~1435 ms

Weekly updates have finished. The Retail Pharmacy Partnership dataset represents doses of vaccine allocated from the federal government directly to Pennsylvania’s retail pharmacy partners. The partners then determine which stores to send the allocated doses to, with the department’s input to ensure we are meeting the needs of all Pennsylvanians. This dataset will be updated We…

Example:

```json
{
  "action": "government.data_pa_data_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.pa.gov

`government.data_pa_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.pa.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_pa_data_datasets.search",
  "inputs": {
    "domains": "data.pa.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.pa.gov

`government.data_pa_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~785 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"mcba-yywm"` |

Example:

```json
{
  "action": "government.data_pa_data_rows.get",
  "inputs": {
    "dataset_id": "mcba-yywm"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.pa.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.pa.gov/opensearch.xml

## Not used

- `/resource/kayn-sjhx.json`: failed live test: unstable response shape

