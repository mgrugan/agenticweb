# Nepal Rastra Bank Exchange Rates

Official daily buying and selling rates of the Nepalese rupee against the US dollar and other currencies, for any date range.

- **Category:** finance
- **Website:** https://www.nrb.org.np/forex/
- **API:** https://www.nrb.org.np
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Official exchange rates for a date range

`finance.nepal_rastra_bank_fo_fx.list` · `GET /api/forex/v1/rates` · passed 3/3 live tests, ~1462 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `from` | yes | string | `"2024-01-01"` |
| `to` | yes | string | `"2024-01-05"` |
| `page` | yes | integer | `1` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.nepal_rastra_bank_fo_fx.list",
  "inputs": {
    "from": "2024-01-01",
    "to": "2024-01-05",
    "page": 1,
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.nrb.org.np.
Forms found: 4 (1 search).

