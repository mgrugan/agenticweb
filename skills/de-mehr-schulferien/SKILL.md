# mehr-schulferien.de (German school holidays)

School holiday and public holiday dates for every German federal state.

- **Category:** data
- **Website:** https://www.mehr-schulferien.de/developers
- **API:** https://www.mehr-schulferien.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### School and public holidays for a federal state between two dates

`data.de_mehr_schulferien_school_holidays.get` · `GET /api/v2.1/federal-states/{state}/periods` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `state` | yes | string | `"berlin"` |
| `start_date` | yes | string | `"2026-01-01"` |
| `end_date` | yes | string | `"2026-12-31"` |

Example:

```json
{
  "action": "data.de_mehr_schulferien_school_holidays.get",
  "inputs": {
    "state": "berlin",
    "start_date": "2026-01-01",
    "end_date": "2026-12-31"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.mehr-schulferien.de.
Forms found: 1 (0 search).

