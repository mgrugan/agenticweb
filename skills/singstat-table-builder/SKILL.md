# Singapore Department of Statistics

Official Singapore statistics: GDP, prices and other tables from the SingStat Table Builder, with a search to find the right table.

- **Category:** finance
- **Website:** https://tablebuilder.singstat.gov.sg/view-api/for-developers
- **API:** https://tablebuilder.singstat.gov.sg
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Values of a statistics table

`finance.singstat_table_build_data.get` · `GET /api/table/tabledata/{table}` · passed 3/3 live tests, ~412 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `table` | yes | string | `"M015631"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "finance.singstat_table_build_data.get",
  "inputs": {
    "table": "M015631",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://tablebuilder.singstat.gov.sg.

## Not used

- `/api/table/resourceid`: failed live test: timeout

