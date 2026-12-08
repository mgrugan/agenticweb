# Medicaid.gov Open Data

Search Medicaid and CHIP datasets (enrolment, drug utilisation, drug pricing, managed care) and pull rows from them.

- **Category:** health
- **Website:** https://data.medicaid.gov/
- **API:** https://data.medicaid.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Medicaid and CHIP datasets by keyword

`health.us_medicaid_data_medicaid.get` · `GET /api/1/search` · passed 3/3 live tests, ~1513 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fulltext` | yes | string | `"enrollment"` |

Example:

```json
{
  "action": "health.us_medicaid_data_medicaid.get",
  "inputs": {
    "fulltext": "enrollment"
  }
}
```

### Get rows from a Medicaid dataset (example: State Drug Utilization Data)

`health.us_medicaid_data_medicaid2.get` · `GET /api/1/datastore/query/{datasetId}/0` · passed 3/3 live tests, ~602 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `datasetId` | yes | string | `"d890d3a9-6b00-43fd-8b31-fcba4c8e2909"` |
| `limit` | yes | integer | `3` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "health.us_medicaid_data_medicaid2.get",
  "inputs": {
    "datasetId": "d890d3a9-6b00-43fd-8b31-fcba4c8e2909",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://data.medicaid.gov.

