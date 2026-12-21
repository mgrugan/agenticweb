# Hebcal (Jewish calendar)

Jewish holidays and Hebrew dates for any year, for planning school calendars and religious-education lessons.

- **Category:** data
- **Website:** https://www.hebcal.com/home/developer-apis
- **API:** https://www.hebcal.com
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Convert a Gregorian date to a Hebrew date

`data.hebcal_calendar.get` · `GET /converter` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cfg` | yes | string | `"json"` |
| `date` | yes | string | `"2026-12-05"` |
| `g2h` | yes | integer | `1` |

Example:

```json
{
  "action": "data.hebcal_calendar.get",
  "inputs": {
    "cfg": "json",
    "date": "2026-12-05",
    "g2h": 1
  }
}
```

### Jewish holidays in a year

`data.hebcal_calendar2.get` · `GET /hebcal` · passed 3/3 live tests, ~218 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `v` | yes | integer | `1` |
| `cfg` | yes | string | `"json"` |
| `maj` | yes | string | `"on"` |
| `year` | yes | integer | `2026` |
| `min` | no | string |  |

Example:

```json
{
  "action": "data.hebcal_calendar2.get",
  "inputs": {
    "v": 1,
    "cfg": "json",
    "maj": "on",
    "year": 2026
  }
}
```

## Site map

Crawled 3 page(s) on https://www.hebcal.com.
Forms found: 3 (3 search).
Publishes llms.txt.

