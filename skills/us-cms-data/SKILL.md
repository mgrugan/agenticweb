# CMS Data (Medicare data and Provider Data Catalog)

Pull rows from Centers for Medicare & Medicaid Services datasets: Medicare enrolment and provider files, plus the Provider Data Catalog behind Care Compare (hospitals, clinicians, nursing homes).

- **Category:** health
- **Website:** https://data.cms.gov/
- **API:** https://data.cms.gov
- **robots.txt:** 44 rules apply, crawl delay 10s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a Provider Data Catalog dataset's title, description, update date and dow…

`health.us_cms_data_providers.get` · `GET /provider-data/api/1/metastore/schemas/dataset/items/{datasetId}` · passed 3/3 live tests, ~140 ms

Get a Provider Data Catalog dataset's title, description, update date and download links

| Input | Required | Type | Tested with |
|---|---|---|---|
| `datasetId` | yes | string | `"xubh-q36u"` |

Example:

```json
{
  "action": "health.us_cms_data_providers.get",
  "inputs": {
    "datasetId": "xubh-q36u"
  }
}
```

### Get rows from a data.cms.gov dataset, optionally filtered by keyword

`health.us_cms_data_medicare.search` · `GET /data-api/v1/dataset/{datasetId}/data` · passed 3/3 live tests, ~120 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `datasetId` | yes | string | `"9552739e-3d05-4c1b-8eff-ecabf391e2e5"` |
| `size` | yes | integer | `3` |
| `keyword` | no | string |  |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "health.us_cms_data_medicare.search",
  "inputs": {
    "datasetId": "9552739e-3d05-4c1b-8eff-ecabf391e2e5",
    "size": 3
  }
}
```

### Get rows from a Provider Data Catalog dataset (e.g. xubh-q36u = Hospital Gene…

`health.us_cms_data_providers2.get` · `GET /provider-data/api/1/datastore/query/{datasetId}/0` · passed 3/3 live tests, ~188 ms

Get rows from a Provider Data Catalog dataset (e.g. xubh-q36u = Hospital General Information)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `datasetId` | yes | string | `"xubh-q36u"` |
| `limit` | yes | integer | `3` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "health.us_cms_data_providers2.get",
  "inputs": {
    "datasetId": "xubh-q36u",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cms.gov.

