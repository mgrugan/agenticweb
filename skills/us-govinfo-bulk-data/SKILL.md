# GovInfo Bulk Data Directory

Browse the Government Publishing Office's bulk data folders for congressional bills by Congress and session.

- **Category:** government
- **Website:** https://www.govinfo.gov/bulkdata
- **API:** https://www.govinfo.gov
- **robots.txt:** 53 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Bill types available for a session

`government.us_govinfo_bulk_data_congress.get` · `GET /bulkdata/json/BILLS/{congress}/{session}` · passed 3/3 live tests, ~14192 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `congress` | yes | integer | `118` |
| `session` | yes | integer | `1` |

Example:

```json
{
  "action": "government.us_govinfo_bulk_data_congress.get",
  "inputs": {
    "congress": 118,
    "session": 1
  }
}
```

## Site map

Crawled 1 page(s) on https://www.govinfo.gov.

## Not used

- `/bulkdata/json/BILLS/{congress}`: failed live test: timeout

