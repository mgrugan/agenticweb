# German Public Holidays (Feiertage)

Public holidays in Germany for any year, for the whole country or a single federal state.

- **Category:** data
- **Website:** https://feiertage-api.de/
- **API:** https://feiertage-api.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Public holidays in one German state for a year

`data.german_feiertage_holidays.get` · `GET /api/` · passed 3/3 live tests, ~288 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `jahr` | yes | integer | `2027` |
| `nur_land` | yes | string | `"BY"` |

Example:

```json
{
  "action": "data.german_feiertage_holidays.get",
  "inputs": {
    "jahr": 2027,
    "nur_land": "BY"
  }
}
```

## Site map

Crawled 3 page(s) on https://feiertage-api.de.
Forms found: 1 (0 search).

