# CourtListener: US Courts Directory

List US federal and state courts with their names, jurisdictions and citation abbreviations.

- **Category:** government
- **Website:** https://www.courtlistener.com/help/api/rest/
- **API:** https://www.courtlistener.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List courts

`government.us_courtlistener_cou_courts.list` · `GET /api/rest/v4/courts/` · passed 3/3 live tests, ~1308 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page_size` | no | integer | `3` |

Example:

```json
{
  "action": "government.us_courtlistener_cou_courts.list",
  "inputs": {
    "page_size": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://www.courtlistener.com.

## Not used

- `/api/rest/v4/courts/{courtId}/`: failed live test: HTTP 429

