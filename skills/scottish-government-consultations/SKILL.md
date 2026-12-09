# Scottish Government Consultations

Public consultations run by the Scottish Government: title, department, opening and closing dates and a link to respond or read the outcome.

- **Category:** government
- **Website:** https://consult.gov.scot/
- **API:** https://consult.gov.scot
- **robots.txt:** 2 rules apply, crawl delay 5s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Scottish Government consultations by keyword and status

`government.scottish_government_consultations.list` · `GET /api/2.4/json_search_results` · passed 3/3 live tests, ~1061 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tx` | yes | string | `"energy"` |
| `st` | no | string |  |

Example:

```json
{
  "action": "government.scottish_government_consultations.list",
  "inputs": {
    "tx": "energy"
  }
}
```

## Site map

Crawled 3 page(s) on https://consult.gov.scot.
Forms found: 5 (4 search).

