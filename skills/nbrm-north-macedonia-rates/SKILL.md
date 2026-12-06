# National Bank of North Macedonia

Official Macedonian denar exchange rates from the National Bank of the Republic of North Macedonia for any date range.

- **Category:** finance
- **Website:** https://www.nbrm.mk/web-servis-novo-en.nspx
- **API:** https://www.nbrm.mk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Official denar exchange rates between two dates

`finance.nbrm_north_macedonia_fx.get` · `GET /KLServiceNOV/GetExchangeRate` · passed 3/3 live tests, ~502 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `StartDate` | yes | string | `"15.01.2024"` |
| `EndDate` | yes | string | `"15.01.2024"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "finance.nbrm_north_macedonia_fx.get",
  "inputs": {
    "StartDate": "15.01.2024",
    "EndDate": "15.01.2024",
    "format": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.nbrm.mk.

