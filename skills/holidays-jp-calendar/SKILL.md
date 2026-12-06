# Holidays JP

Japanese national holidays by year as a simple date-to-name list.

- **Category:** data
- **Website:** https://holidays-jp.github.io/
- **API:** https://holidays-jp.github.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Japanese national holidays for last, this and next year

`data.holidays_jp_calendar_holidays.get` · `GET /api/v1/date.json` · passed 3/3 live tests, ~104 ms

Example:

```json
{
  "action": "data.holidays_jp_calendar_holidays.get",
  "inputs": {}
}
```

### Japanese national holidays in a year

`data.holidays_jp_calendar_holidays2.get` · `GET /api/v1/{year}/date.json` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2026` |

Example:

```json
{
  "action": "data.holidays_jp_calendar_holidays2.get",
  "inputs": {
    "year": 2026
  }
}
```

## Site map

Crawled 3 page(s) on https://holidays-jp.github.io.

