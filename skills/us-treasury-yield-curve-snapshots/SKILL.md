# US Treasury Yield Curve (ustreasuryyieldcurve.com)

Daily US Treasury par yield curve for a date (1 month to 30 years), republished from Treasury's daily rates as JSON. Unofficial mirror; check against Treasury for filings.

- **Category:** finance
- **Website:** https://www.ustreasuryyieldcurve.com/
- **API:** https://www.ustreasuryyieldcurve.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Treasury yield curve for a date

`finance.us_treasury_yield_cu_rates.get` · `GET /api/v1/yield_curve_snapshot` · passed 3/3 live tests, ~143 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"2024-01-02"` |

Example:

```json
{
  "action": "finance.us_treasury_yield_cu_rates.get",
  "inputs": {
    "date": "2024-01-02"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.ustreasuryyieldcurve.com.

