# Svenska Dagar

Swedish calendar for payroll: for every day whether it is a working day, a public holiday or a bridge day, with week number and name day.

- **Category:** data
- **Website:** https://sholiday.faboul.se/
- **API:** https://sholiday.faboul.se
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Swedish working days and holidays in a year

`data.svenska_dagar_workin_holidays.get` · `GET /dagar/v2.1/{year}` · passed 3/3 live tests, ~548 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2026` |

Example:

```json
{
  "action": "data.svenska_dagar_workin_holidays.get",
  "inputs": {
    "year": 2026
  }
}
```

### Swedish working days and holidays in a month

`data.svenska_dagar_workin_holidays2.get` · `GET /dagar/v2.1/{year}/{month}` · passed 3/3 live tests, ~266 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2026` |
| `month` | yes | integer | `12` |

Example:

```json
{
  "action": "data.svenska_dagar_workin_holidays2.get",
  "inputs": {
    "year": 2026,
    "month": 12
  }
}
```

## Site map

Crawled 3 page(s) on https://sholiday.faboul.se.

