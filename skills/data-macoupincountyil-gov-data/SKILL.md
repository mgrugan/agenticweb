# data.macoupincountyil.gov

Open data published by data.macoupincountyil.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.macoupincountyil.gov
- **API:** https://data.macoupincountyil.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### 2020 Census Figures for Macoupin County

`government.data_macoupincountyi_top1.get` · `GET /resource/kea8-zryk.json` · passed 3/3 live tests, ~128 ms

Example:

```json
{
  "action": "government.data_macoupincountyi_top1.get",
  "inputs": {}
}
```

### Plats & Surveys

`government.data_macoupincountyi_top2.get` · `GET /resource/7wbj-hm5p.json` · passed 3/3 live tests, ~157 ms

All County plats and surveys recorded before 2008 are linked in this dataset.

Example:

```json
{
  "action": "government.data_macoupincountyi_top2.get",
  "inputs": {}
}
```

### Audits

`government.data_macoupincountyi_top3.get` · `GET /resource/72at-ckwy.json` · passed 3/3 live tests, ~137 ms

All County Audit reports filed with the County Clerk's office are available in this dataset.

Example:

```json
{
  "action": "government.data_macoupincountyi_top3.get",
  "inputs": {}
}
```

### Macoupin County - Payroll

`government.data_macoupincountyi_top4.get` · `GET /resource/mvgg-3mfu.json` · passed 3/3 live tests, ~596 ms

Dataset that powers: http://payroll.macoupincountyil.gov/

Example:

```json
{
  "action": "government.data_macoupincountyi_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.macoupincountyil.gov

`government.data_macoupincountyi_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.macoupincountyil.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_macoupincountyi_datasets.search",
  "inputs": {
    "domains": "data.macoupincountyil.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.macoupincountyil.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.macoupincountyil.gov/opensearch.xml

## Not used

- `/resource/{dataset_id}.json`: failed live test: timeout

