# UK Parliament Bills

Every bill before the UK Parliament: search by topic, see sponsors and summary, and track which stage it has reached in each House.

- **Category:** government
- **Website:** https://bills-api.parliament.uk/index.html
- **API:** https://bills-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search UK bills by keyword

`government.uk_parliament_bills_legislation.list` · `GET /api/v1/Bills` · passed 3/3 live tests, ~1357 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `SearchTerm` | yes | string | `"data"` |
| `Take` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_bills_legislation.list",
  "inputs": {
    "SearchTerm": "data"
  }
}
```

### Get a bill's summary, sponsors and current stage

`government.uk_parliament_bills_legislation.get` · `GET /api/v1/Bills/{billId}` · passed 3/3 live tests, ~536 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `billId` | yes | integer | `3737` |

Example:

```json
{
  "action": "government.uk_parliament_bills_legislation.get",
  "inputs": {
    "billId": 3737
  }
}
```

### List the stages a bill has passed with their dates

`government.uk_parliament_bills_legislation2.get` · `GET /api/v1/Bills/{billId}/Stages` · passed 3/3 live tests, ~277 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `billId` | yes | integer | `3737` |

Example:

```json
{
  "action": "government.uk_parliament_bills_legislation2.get",
  "inputs": {
    "billId": 3737
  }
}
```

## Site map

Crawled 1 page(s) on https://bills-api.parliament.uk.

