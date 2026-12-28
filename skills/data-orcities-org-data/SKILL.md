# data.orcities.org

Open data published by data.orcities.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.orcities.org
- **API:** https://data.orcities.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### 2018 Salary Survey Data

`government.data_orcities_data_top1.get` · `GET /resource/yh2y-34u7.json` · passed 3/3 live tests, ~2297 ms

This data comes from the 2018 salary survey data. Please notethe following: 1. Where able, the data has been altered to reflect the annual pay of the average employee in this city and in this position based on the city's salary range. 2. Not all salaries and wages of less than 1 FTE could be confirmed. As a result, some salaries for positions with less than 1 FTE are either th…

Example:

```json
{
  "action": "government.data_orcities_data_top1.get",
  "inputs": {}
}
```

### City financial data

`government.data_orcities_data_top2.get` · `GET /resource/n3gy-ac7h.json` · passed 3/3 live tests, ~541 ms

Dataset contains selected budget information from 2006 to 2014 for 50 cities. The data includes: property tax revenue, public safety expenditure, governmental fund revenue and expenditure and general fund revenue and expenditure.

Example:

```json
{
  "action": "government.data_orcities_data_top2.get",
  "inputs": {}
}
```

### Police Departments and Total Employees

`government.data_orcities_data_top3.get` · `GET /resource/2wew-eeq2.json` · passed 3/3 live tests, ~243 ms

List of Cities with Police Departments and respective FTE as of 2013.

Example:

```json
{
  "action": "government.data_orcities_data_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.orcities.org

`government.data_orcities_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~129 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.orcities.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_orcities_data_datasets.search",
  "inputs": {
    "domains": "data.orcities.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.orcities.org

`government.data_orcities_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1383 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"yh2y-34u7"` |

Example:

```json
{
  "action": "government.data_orcities_data_rows.get",
  "inputs": {
    "dataset_id": "yh2y-34u7"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.orcities.org.
Forms found: 2 (2 search).
OpenSearch: https://data.orcities.org/opensearch.xml

## Not used

- `/resource/gfdb-jbxz.json`: failed live test: response exceeds 1000000 bytes

