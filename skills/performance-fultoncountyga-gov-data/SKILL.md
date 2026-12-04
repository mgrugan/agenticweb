# performance.fultoncountyga.gov

Open data published by performance.fultoncountyga.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://performance.fultoncountyga.gov
- **API:** https://performance.fultoncountyga.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Jail Report: Bookings and Releases

`government.performance_fultonco_top1.get` · `GET /resource/8qau-g5ub.json` · passed 3/3 live tests, ~149 ms

The number of monthly inmate bookings into and releases from Fulton County detention facilities including the main jail.

Example:

```json
{
  "action": "government.performance_fultonco_top1.get",
  "inputs": {}
}
```

### Fulton Department Performance Measures 2

`government.performance_fultonco_top2.get` · `GET /resource/9gsj-dpqe.json` · passed 3/3 live tests, ~2105 ms

Example:

```json
{
  "action": "government.performance_fultonco_top2.get",
  "inputs": {}
}
```

### Crime Rate By Jurisdiction

`government.performance_fultonco_top3.get` · `GET /resource/umjm-w44k.json` · passed 3/3 live tests, ~1189 ms

Violent crime rate for each jurisdiction in Fulton County, Georgia (2014 and 2015)

Example:

```json
{
  "action": "government.performance_fultonco_top3.get",
  "inputs": {}
}
```

### Strategic Performance Measures

`government.performance_fultonco_top4.get` · `GET /resource/a6cv-kztp.json` · passed 3/3 live tests, ~748 ms

Complete set of strategic-level performance measures with current and historic metric values.

Example:

```json
{
  "action": "government.performance_fultonco_top4.get",
  "inputs": {}
}
```

### Search the datasets published on performance.fultoncountyga.gov

`government.performance_fultonco_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~104 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"performance.fultoncountyga.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.performance_fultonco_datasets.search",
  "inputs": {
    "domains": "performance.fultoncountyga.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on performance.fultoncountyga.gov

`government.performance_fultonco_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1451 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"8qau-g5ub"` |

Example:

```json
{
  "action": "government.performance_fultonco_rows.get",
  "inputs": {
    "dataset_id": "8qau-g5ub"
  }
}
```

## Site map

Crawled 1 page(s) on https://performance.fultoncountyga.gov.
Forms found: 2 (2 search).
OpenSearch: https://performance.fultoncountyga.gov/opensearch.xml

