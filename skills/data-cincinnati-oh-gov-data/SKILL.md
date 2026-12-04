# data.cincinnati-oh.gov

Open data published by data.cincinnati-oh.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cincinnati-oh.gov
- **API:** https://data.cincinnati-oh.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### City of Cincinnati Employees w/ Salaries

`government.data_cincinnati_oh_d_top2.get` · `GET /resource/wmj4-ygbf.json` · passed 3/3 live tests, ~1098 ms

Data Description: This dataset lists all current City of Cincinnati employees, including full names, department, position title, full-time employee status, employee age range, employee race, and annual salary rate. Data Creation: This data is pulled directly from the City's HR software; which centralizes all department HR actions city wide. Data Created By: City Human Resource…

Example:

```json
{
  "action": "government.data_cincinnati_oh_d_top2.get",
  "inputs": {}
}
```

### Cincinnati Building Permits

`government.data_cincinnati_oh_d_top3.get` · `GET /resource/uhjb-xac9.json` · passed 3/3 live tests, ~414 ms

Data Description: Cincinnati Building Permits that have been applied for since January 1, 2010. Data Creation: Data is entered by the Buildings & Inspections department. Data Created By: City of Cincinnati Refresh Frequency: Daily CincyInsights: The City of Cincinnati maintains an interactive dashboard portal, CincyInsights in addition to our Open Data in an effort to increase…

Example:

```json
{
  "action": "government.data_cincinnati_oh_d_top3.get",
  "inputs": {}
}
```

### Cincinnati Fire Incidents (CAD) (including EMS: ALS/BLS)

`government.data_cincinnati_oh_d_top4.get` · `GET /resource/vnsz-a3wp.json` · passed 3/3 live tests, ~352 ms

Data Description: Fire Incident data includes all fire incident responses. This includes emergency medical services (EMS) calls, fires, rescue incidents, and all other services handled by the Fire Department. All runs are coded according to classification: for EMS, this includes ALS (advanced life support); BLS (basic life support); etc. Data Creation: This data is created whe…

Example:

```json
{
  "action": "government.data_cincinnati_oh_d_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.cincinnati-oh.gov

`government.data_cincinnati_oh_d_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~67 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cincinnati-oh.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cincinnati_oh_d_datasets.search",
  "inputs": {
    "domains": "data.cincinnati-oh.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cincinnati-oh.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.cincinnati-oh.gov/opensearch.xml

## Not used

- `/resource/pid3-z56k.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

