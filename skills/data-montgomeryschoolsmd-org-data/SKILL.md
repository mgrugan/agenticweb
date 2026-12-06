# data.montgomeryschoolsmd.org

Open data published by data.montgomeryschoolsmd.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.montgomeryschoolsmd.org
- **API:** https://data.montgomeryschoolsmd.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### FY2017 Official Enrollment

`government.data_montgomeryschoo_top1.get` · `GET /resource/ha7t-qqnk.json` · passed 3/3 live tests, ~377 ms

Fiscal Year 2017 Official Enrollment

Example:

```json
{
  "action": "government.data_montgomeryschoo_top1.get",
  "inputs": {}
}
```

### FY2016 MCPS Operating Budget

`government.data_montgomeryschoo_top2.get` · `GET /resource/u7b4-7dy2.json` · passed 3/3 live tests, ~434 ms

Example:

```json
{
  "action": "government.data_montgomeryschoo_top2.get",
  "inputs": {}
}
```

### FY2013 Official Enrollment

`government.data_montgomeryschoo_top3.get` · `GET /resource/qfi7-ssj8.json` · passed 3/3 live tests, ~1056 ms

This data set provides the enrollment information of students who were enrolled on September 30th, 2012 by grade level and demographic subgroups. In accordance with federal and state guidelines, results are not reported (--) for groups with fewer than twenty (20) students enrolled.

Example:

```json
{
  "action": "government.data_montgomeryschoo_top3.get",
  "inputs": {}
}
```

### FY2014 Official Enrollment

`government.data_montgomeryschoo_top4.get` · `GET /resource/p2uf-v7dg.json` · passed 3/3 live tests, ~3184 ms

This data set provides the enrollment information of students who were enrolled on September 30th, 2013 by grade level and demographic subgroups. In accordance with federal and state guidelines, results are not reported (--) for groups with fewer than twenty (20) students enrolled.

Example:

```json
{
  "action": "government.data_montgomeryschoo_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.montgomeryschoolsmd.org

`government.data_montgomeryschoo_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.montgomeryschoolsmd.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_montgomeryschoo_datasets.search",
  "inputs": {
    "domains": "data.montgomeryschoolsmd.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.montgomeryschoolsmd.org

`government.data_montgomeryschoo_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~3671 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"ha7t-qqnk"` |

Example:

```json
{
  "action": "government.data_montgomeryschoo_rows.get",
  "inputs": {
    "dataset_id": "ha7t-qqnk"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.montgomeryschoolsmd.org.
Forms found: 2 (2 search).
OpenSearch: https://data.montgomeryschoolsmd.org/opensearch.xml

