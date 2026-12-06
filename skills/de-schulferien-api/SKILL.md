# Schulferien API (German school holidays by year)

German school holiday periods for a year and federal state.

- **Category:** data
- **Website:** https://schulferien-api.de
- **API:** https://schulferien-api.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### School holidays for a year and state

`data.de_schulferien_api_school_holidays.get` · `GET /api/v1/{year}/{state}` · passed 3/3 live tests, ~240 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2026` |
| `state` | yes | string | `"BY"` |

Example:

```json
{
  "action": "data.de_schulferien_api_school_holidays.get",
  "inputs": {
    "year": 2026,
    "state": "BY"
  }
}
```

## Site map

Crawled 3 page(s) on https://schulferien-api.de.

