# China Holiday Calendar (timor.tech)

Chinese public holidays and the make-up working weekends for a year, needed for payroll and working-day counts in mainland China.

- **Category:** data
- **Website:** https://timor.tech/api/holiday/
- **API:** https://timor.tech
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Holidays and adjusted working days for a year

`data.china_holiday_calend_holidays.get` · `GET /api/holiday/year/{year}` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2026` |

Example:

```json
{
  "action": "data.china_holiday_calend_holidays.get",
  "inputs": {
    "year": 2026
  }
}
```

## Site map

Crawled 3 page(s) on https://timor.tech.

