# data.cityofchicago.org

Open data published by data.cityofchicago.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cityofchicago.org
- **API:** https://data.cityofchicago.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current Employee Names, Salaries, and Position Titles

`government.data_cityofchicago_d_top2.get` · `GET /resource/xzkq-xp2w.json` · passed 3/3 live tests, ~3188 ms

This dataset is a listing of all active City of Chicago employees, complete with full names, departments, positions, employment status (part-time or full-time), frequency of hourly employee –where applicable—and annual salaries or hourly rate. Please note that "active" has a specific meaning for Human Resources purposes and will sometimes exclude employees on certain types of…

Example:

```json
{
  "action": "government.data_cityofchicago_d_top2.get",
  "inputs": {}
}
```

### Crimes - 2001 to Present

`government.data_cityofchicago_d_top4.get` · `GET /resource/ijzp-q8t2.json` · passed 3/3 live tests, ~1914 ms

This dataset reflects reported incidents of crime (with the exception of murders where data exists for each victim) that occurred in the City of Chicago from 2001 to present, minus the most recent seven days. Data is extracted from the Chicago Police Department's CLEAR (Citizen Law Enforcement Analysis and Reporting) system. In order to protect the privacy of crime victims, ad…

Example:

```json
{
  "action": "government.data_cityofchicago_d_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.cityofchicago.org

`government.data_cityofchicago_d_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cityofchicago.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cityofchicago_d_datasets.search",
  "inputs": {
    "domains": "data.cityofchicago.org",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cityofchicago.org.
Forms found: 2 (2 search).
OpenSearch: https://data.cityofchicago.org/opensearch.xml

## Not used

- `/resource/ydr8-5enu.json`: failed live test: response exceeds 1000000 bytes
- `/resource/85ca-t3if.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

