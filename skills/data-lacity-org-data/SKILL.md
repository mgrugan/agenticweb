# data.lacity.org

Open data published by data.lacity.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.lacity.org
- **API:** https://data.lacity.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Listing of Active Businesses

`government.data_lacity_data_top1.get` · `GET /resource/6rrh-rzua.json` · passed 3/3 live tests, ~2930 ms

Listing of all active businesses currently registered with the Office of Finance. An "active" business is defined as a registered business whose owner has not notified the Office of Finance of a cease of business operations. Update Interval: Monthly. NAICS Codes are from 2007 NAICS: https://www.census.gov/cgi-bin/sssd/naics/naicsrch?chart=2007

Example:

```json
{
  "action": "government.data_lacity_data_top1.get",
  "inputs": {}
}
```

### Crime Data from 2020 to 2024

`government.data_lacity_data_top2.get` · `GET /resource/2nrs-mtv8.json` · passed 3/3 live tests, ~2831 ms

******Notice: Transition to NIBRS-Compliant Crime Data Reporting The Los Angeles Police Department (LAPD) has completed its transition from the legacy Records Management System, which reported crime and arrest data under Uniform Crime Reporting (UCR) standards, to a modernized system fully aligned with the National Incident-Based Reporting System (NIBRS). As part of this trans…

Example:

```json
{
  "action": "government.data_lacity_data_top2.get",
  "inputs": {}
}
```

### Los Angeles International Airport (LAX) - Parking Lots Current Status

`government.data_lacity_data_top3.get` · `GET /resource/dik5-hwp6.json` · passed 3/3 live tests, ~140 ms

Displays parking information capacity live. Information on Parking lots; 1, 2A, 2B, 3, 4, 5, 6, 7, C. Data is updated every five minutes

Example:

```json
{
  "action": "government.data_lacity_data_top3.get",
  "inputs": {}
}
```

### Addresses in the City of Los Angeles

`government.data_lacity_data_top4.get` · `GET /resource/4ca8-mxuh.json` · passed 3/3 live tests, ~6166 ms

Official addresses assigned in the City of Los Angeles created and maintained by the Bureau of Engineering.

Example:

```json
{
  "action": "government.data_lacity_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.lacity.org

`government.data_lacity_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.lacity.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_lacity_data_datasets.search",
  "inputs": {
    "domains": "data.lacity.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.lacity.org

`government.data_lacity_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1315 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"6rrh-rzua"` |

Example:

```json
{
  "action": "government.data_lacity_data_rows.get",
  "inputs": {
    "dataset_id": "6rrh-rzua"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.lacity.org.
Forms found: 2 (2 search).
OpenSearch: https://data.lacity.org/opensearch.xml

