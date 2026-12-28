# Bank of Israel Series

Official Bank of Israel representative exchange rates of the shekel for a date range.

- **Category:** finance
- **Website:** https://www.boi.org.il/en/economic-roles/statistics/
- **API:** https://edge.boi.gov.il
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Representative shekel exchange rate for a currency

`finance.bank_of_israel_fx.get` · `GET /FusionEdgeServer/sdmx/v2/data/dataflow/BOI.STATISTICS/EXR/1.0/{series}` · passed 3/3 live tests, ~1031 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `series` | yes | string | `"RER_USD_ILS"` |
| `format` | yes | string | `"sdmx-json"` |
| `startperiod` | yes | string | `"2024-01-02"` |
| `endperiod` | yes | string | `"2024-01-05"` |

Example:

```json
{
  "action": "finance.bank_of_israel_fx.get",
  "inputs": {
    "series": "RER_USD_ILS",
    "format": "sdmx-json",
    "startperiod": "2024-01-02",
    "endperiod": "2024-01-05"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.boi.org.il.

