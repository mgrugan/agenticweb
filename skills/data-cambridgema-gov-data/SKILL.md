# data.cambridgema.gov

Open data published by data.cambridgema.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cambridgema.gov
- **API:** https://data.cambridgema.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### COVID-19 Cases in Cambridge (Historical)

`government.data_cambridgema_dat_top1.get` · `GET /resource/inw8-ircw.json` · passed 3/3 live tests, ~1706 ms

This dataset is no longer being updated as of 12/8/2020. It is being retained on the Open Data Portal for its potential historical interest. A more current (but also no longer active) version of the dataset is available here: https://data.cambridgema.gov/dataset/COVID-19-Cases-in-Cambridge-Daily-Snapshot/5dms-3pz8/data COVID-19 cases in the City of Cambridge as reported by the…

Example:

```json
{
  "action": "government.data_cambridgema_dat_top1.get",
  "inputs": {}
}
```

### Budget - Salaries

`government.data_cambridgema_dat_top2.get` · `GET /resource/ixg8-tyau.json` · passed 3/3 live tests, ~547 ms

Budgeted salary amounts by position for City of Cambridge departments and Cambridge Public Schools. Each row represents a budgeted position for a fiscal year and includes service area, department, division, position number, job title, and total budgeted salary. Cambridge's fiscal year runs from July 1 to June 30. Data currently covers FY2017 through FY2027. For more informatio…

Example:

```json
{
  "action": "government.data_cambridgema_dat_top2.get",
  "inputs": {}
}
```

### Crime Reports

`government.data_cambridgema_dat_top3.get` · `GET /resource/xuad-73uj.json` · passed 3/3 live tests, ~1798 ms

List of crime incidents featured in the Cambridge Police Department’s Annual Crime Reports and reported in the City of Cambridge since 2009. Includes more than 40 crime types. Certain crime types are excluded due to confidentiality and/or protection of privacy. Please Note: Addresses do not represent the actual location of the crime, but a near approximation within 100 block r…

Example:

```json
{
  "action": "government.data_cambridgema_dat_top3.get",
  "inputs": {}
}
```

### Daily Police Log

`government.data_cambridgema_dat_top4.get` · `GET /resource/3gki-wyrb.json` · passed 3/3 live tests, ~434 ms

The Daily Police Log offers a comprehensive overview of incidents reported to and by the Cambridge Police Department (CPD). Each entry represents a distinct call for service or police report, encompassing a wide range of public safety activities, from criminal offenses to non-criminal matters. To protect the privacy of individuals involved, personal identifiers are omitted fro…

Example:

```json
{
  "action": "government.data_cambridgema_dat_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.cambridgema.gov

`government.data_cambridgema_dat_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cambridgema.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cambridgema_dat_datasets.search",
  "inputs": {
    "domains": "data.cambridgema.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.cambridgema.gov

`government.data_cambridgema_dat_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1895 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"inw8-ircw"` |

Example:

```json
{
  "action": "government.data_cambridgema_dat_rows.get",
  "inputs": {
    "dataset_id": "inw8-ircw"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cambridgema.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.cambridgema.gov/opensearch.xml

