# data.norfolk.gov

Open data published by data.norfolk.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.norfolk.gov
- **API:** https://data.norfolk.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Police Active Warrants

`government.data_norfolk_data_top1.get` · `GET /resource/cab7-wvn5.json` · passed 3/3 live tests, ~505 ms

This dataset represents all active warrants recorded by the Norfolk Police Department. Warrants can be searched by type of crime, demographics of persons involved and total number of outstanding warrants. This dataset is updated daily. Note: this dataset does not contain any active warrants that could possibly: • jeopardize an ongoing investigation, or prosecution, or the safe…

Example:

```json
{
  "action": "government.data_norfolk_data_top1.get",
  "inputs": {}
}
```

### Police Arrest Reports

`government.data_norfolk_data_top2.get` · `GET /resource/uxgi-fkzu.json` · passed 3/3 live tests, ~1142 ms

This dataset represents all arrests that occurred in the last 24 hours as recorded by the Norfolk Police Department. This dataset is updated daily.

Example:

```json
{
  "action": "government.data_norfolk_data_top2.get",
  "inputs": {}
}
```

### Police Incident Reports

`government.data_norfolk_data_top3.get` · `GET /resource/r7bn-2egr.json` · passed 3/3 live tests, ~354 ms

This dataset contains incident reports recorded by the Norfolk Police Department that occurred over the last five years. Incidents can be searched by type, location, date and time of occurrence. This dataset is updated daily.

Example:

```json
{
  "action": "government.data_norfolk_data_top3.get",
  "inputs": {}
}
```

### Employee Salaries

`government.data_norfolk_data_top4.get` · `GET /resource/4fsk-z8s8.json` · passed 3/3 live tests, ~993 ms

This dataset provides base salary information about City of Norfolk employees. This data is provided by Norfolk's Department of Human Resources and is updated daily.

Example:

```json
{
  "action": "government.data_norfolk_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.norfolk.gov

`government.data_norfolk_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~621 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.norfolk.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_norfolk_data_datasets.search",
  "inputs": {
    "domains": "data.norfolk.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.norfolk.gov

`government.data_norfolk_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~504 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"cab7-wvn5"` |

Example:

```json
{
  "action": "government.data_norfolk_data_rows.get",
  "inputs": {
    "dataset_id": "cab7-wvn5"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.norfolk.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.norfolk.gov/opensearch.xml

