# Boostr Chile Holidays

Chilean public holidays by year, flagged when the day is a mandatory non-working day.

- **Category:** data
- **Website:** https://docs.boostr.cl/reference/holidays
- **API:** https://api.boostr.cl
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Chilean public holidays in a year

`data.boostr_chile_holiday_holidays.get` · `GET /holidays/{year}.json` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2026` |

Example:

```json
{
  "action": "data.boostr_chile_holiday_holidays.get",
  "inputs": {
    "year": 2026
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.boostr.cl.
Publishes llms.txt.

