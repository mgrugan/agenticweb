# performance.princegeorgescountymd.gov

Open data published by performance.princegeorgescountymd.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://performance.princegeorgescountymd.gov
- **API:** https://performance.princegeorgescountymd.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### 170- FY19 Proposed, Performance Metrics Obj 3.1

`government.performance_princege_top1.get` · `GET /resource/gfhr-er3d.json` · passed 3/3 live tests, ~1095 ms

Health Department Performance Metrics Objective 3.1- Pregnant Women with Prenatal Care, FY 2019 Proposed Budget.

Example:

```json
{
  "action": "government.performance_princege_top1.get",
  "inputs": {}
}
```

### 177- FY19 Proposed, Performance Metrics, Obj 1.1

`government.performance_princege_top2.get` · `GET /resource/h8af-vzpm.json` · passed 3/3 live tests, ~746 ms

Prince George's County Public Schools/Board of Education Performance Metrics Objective 1.1, FY 2019 Proposed Budget.

Example:

```json
{
  "action": "government.performance_princege_top2.get",
  "inputs": {}
}
```

### 150- FY19 Proposed Performance Metrics, Obj. 1.2

`government.performance_princege_top3.get` · `GET /resource/ar6e-fidn.json` · passed 3/3 live tests, ~2187 ms

Property crime reduction.

Example:

```json
{
  "action": "government.performance_princege_top3.get",
  "inputs": {}
}
```

### 137- FY19 Proposed, Performance Metrics, Obj 2.1

`government.performance_princege_top4.get` · `GET /resource/yavw-p76x.json` · passed 3/3 live tests, ~2069 ms

Family Services Performance Metrics Objective 2.1- Improved School Performance, FY 2019 Proposed Budget

Example:

```json
{
  "action": "government.performance_princege_top4.get",
  "inputs": {}
}
```

### Search the datasets published on performance.princegeorgescountymd.gov

`government.performance_princege_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"performance.princegeorgescountymd.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.performance_princege_datasets.search",
  "inputs": {
    "domains": "performance.princegeorgescountymd.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on performance.princegeorgescountymd.gov

`government.performance_princege_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1534 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"gfhr-er3d"` |

Example:

```json
{
  "action": "government.performance_princege_rows.get",
  "inputs": {
    "dataset_id": "gfhr-er3d"
  }
}
```

## Site map

Crawled 1 page(s) on https://performance.princegeorgescountymd.gov.
Forms found: 2 (2 search).
OpenSearch: https://performance.princegeorgescountymd.gov/opensearch.xml

