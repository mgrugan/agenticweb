# UK Parliament Bills

Bills before the UK Parliament: search by words such as 'finance' and read a bill's title, sponsors and current stage.

- **Category:** government
- **Website:** https://bills-api.parliament.uk/index.html
- **API:** https://bills-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search UK bills

`government.uk_parliament_bills_law.list` · `GET /api/v1/Bills` · passed 3/3 live tests, ~664 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `SearchTerm` | yes | string | `"finance"` |
| `Take` | no | integer |  |
| `Skip` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_bills_law.list",
  "inputs": {
    "SearchTerm": "finance"
  }
}
```

### Get one UK bill

`government.uk_parliament_bills_law.get` · `GET /api/v1/Bills/{billId}` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `billId` | yes | integer | `3880` |

Example:

```json
{
  "action": "government.uk_parliament_bills_law.get",
  "inputs": {
    "billId": 3880
  }
}
```

## Site map

Crawled 1 page(s) on https://bills-api.parliament.uk.

