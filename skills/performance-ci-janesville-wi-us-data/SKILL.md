# performance.ci.janesville.wi.us

Open data published by performance.ci.janesville.wi.us: search its datasets and read their rows.

- **Category:** government
- **Website:** https://performance.ci.janesville.wi.us
- **API:** https://performance.ci.janesville.wi.us
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Property Tax Data

`government.performance_ci_janes_top1.get` · `GET /resource/tpc7-ae4k.json` · passed 3/3 live tests, ~1735 ms

This data looks at the property tax rate per $1,000, the average assessed home value, the average city property taxes paid, and the percentage of City property taxes paid per year.

Example:

```json
{
  "action": "government.performance_ci_janes_top1.get",
  "inputs": {}
}
```

### TID Values Over Time

`government.performance_ci_janes_top2.get` · `GET /resource/rjpy-em54.json` · passed 3/3 live tests, ~1246 ms

Example:

```json
{
  "action": "government.performance_ci_janes_top2.get",
  "inputs": {}
}
```

### Crime Rate Data

`government.performance_ci_janes_top3.get` · `GET /resource/psxu-hnqa.json` · passed 3/3 live tests, ~904 ms

The “Crime Rate” is the number of Part I Index Crimes per 100,000 population. The crime rate for Janesville decreased 12% in 2019 from the previous year. The following chart shows the crime rate for the City of Janesville for a ten year period and the average crime rate during the same period.

Example:

```json
{
  "action": "government.performance_ci_janes_top3.get",
  "inputs": {}
}
```

### Average Number of Twitter Followers

`government.performance_ci_janes_top4.get` · `GET /resource/xns3-m8p7.json` · passed 3/3 live tests, ~1074 ms

Example:

```json
{
  "action": "government.performance_ci_janes_top4.get",
  "inputs": {}
}
```

### Search the datasets published on performance.ci.janesville.wi.us

`government.performance_ci_janes_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~449 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"performance.ci.janesville.wi.us"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.performance_ci_janes_datasets.search",
  "inputs": {
    "domains": "performance.ci.janesville.wi.us",
    "limit": 10
  }
}
```

### Get rows from any dataset on performance.ci.janesville.wi.us

`government.performance_ci_janes_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~449 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"tpc7-ae4k"` |

Example:

```json
{
  "action": "government.performance_ci_janes_rows.get",
  "inputs": {
    "dataset_id": "tpc7-ae4k"
  }
}
```

## Site map

Crawled 1 page(s) on https://performance.ci.janesville.wi.us.
Forms found: 2 (2 search).
OpenSearch: https://performance.ci.janesville.wi.us/opensearch.xml

