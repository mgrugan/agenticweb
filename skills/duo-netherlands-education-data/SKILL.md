# DUO Open Education Data (Netherlands)

Official Dutch education data from DUO: addresses of every primary school, pupil numbers per school, forecasts and more. Search the data sets, then read rows from one.

- **Category:** government
- **Website:** https://onderwijsdata.duo.nl/
- **API:** https://onderwijsdata.duo.nl
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Dutch education data sets

`government.duo_netherlands_educ_datasets.search` · `GET /api/3/action/package_search` · passed 3/3 live tests, ~411 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"basisonderwijs"` |
| `rows` | yes | integer | `3` |

Example:

```json
{
  "action": "government.duo_netherlands_educ_datasets.search",
  "inputs": {
    "q": "basisonderwijs",
    "rows": 3
  }
}
```

### Read rows from a data set, e.g. find Dutch primary schools by town

`government.duo_netherlands_educ_datasets2.search` · `GET /api/3/action/datastore_search` · passed 3/3 live tests, ~190 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource_id` | yes | string | `"dcc9c9a5-6d01-410b-967f-810557588ba4"` |
| `q` | no | string |  |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "government.duo_netherlands_educ_datasets2.search",
  "inputs": {
    "resource_id": "dcc9c9a5-6d01-410b-967f-810557588ba4",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://onderwijsdata.duo.nl.
Publishes llms.txt.

