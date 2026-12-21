# UK Parliament Treaties

International treaties laid before the UK Parliament, with the lead department, the countries involved and the scrutiny timetable.

- **Category:** government
- **Website:** https://treaties-api.parliament.uk/index.html
- **API:** https://treaties-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search treaties by keyword

`government.uk_treaties_treaties.get` · `GET /api/Treaty` · passed 3/3 live tests, ~1067 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `SearchText` | yes | string | `"trade"` |
| `Take` | no | integer |  |

Example:

```json
{
  "action": "government.uk_treaties_treaties.get",
  "inputs": {
    "SearchText": "trade"
  }
}
```

## Site map

Crawled 2 page(s) on https://treaties-api.parliament.uk.

