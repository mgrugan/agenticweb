# National Bank of Ethiopia Exchange Rates

Official daily buying and selling rates of the Ethiopian birr against major currencies.

- **Category:** finance
- **Website:** https://nbe.gov.et/exchange/indicatives-rates/
- **API:** https://api.nbe.gov.et
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Official exchange rates on a date

`finance.ethiopia_nbe_exchang_fx.list` · `GET /api/filter-exchange-rates` · passed 3/3 live tests, ~277 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"2024-10-01"` |

Example:

```json
{
  "action": "finance.ethiopia_nbe_exchang_fx.list",
  "inputs": {
    "date": "2024-10-01"
  }
}
```

## Site map

Crawled 3 page(s) on https://nbe.gov.et.
Forms found: 3 (3 search).

