# New York Fed Reference Rates

Official US overnight interest rates published by the Federal Reserve Bank of New York: SOFR, the effective federal funds rate (EFFR), and the other benchmark rates that loans, swaps and cash products are priced from.

- **Category:** finance
- **Website:** https://markets.newyorkfed.org/static/docs/markets-api.html
- **API:** https://markets.newyorkfed.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest value of every reference rate (SOFR, EFFR, OBFR, TGCR, BGCR, SOFR aver…

`finance.nyfed_reference_rate_rates.get` · `GET /api/rates/all/latest.json` · passed 3/3 live tests, ~201 ms

Latest value of every reference rate (SOFR, EFFR, OBFR, TGCR, BGCR, SOFR averages)

Example:

```json
{
  "action": "finance.nyfed_reference_rate_rates.get",
  "inputs": {}
}
```

### Most recent SOFR rates

`finance.nyfed_reference_rate_sofr.get` · `GET /api/rates/secured/sofr/last/{count}.json` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `count` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.nyfed_reference_rate_sofr.get",
  "inputs": {
    "count": 5
  }
}
```

### Most recent effective federal funds rates

`finance.nyfed_reference_rate_effr.get` · `GET /api/rates/unsecured/effr/last/{count}.json` · passed 3/3 live tests, ~202 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `count` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.nyfed_reference_rate_effr.get",
  "inputs": {
    "count": 5
  }
}
```

### SOFR rates between two dates

`finance.nyfed_reference_rate_sofr2.get` · `GET /api/rates/secured/sofr/search.json` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `startDate` | yes | string | `"2024-01-02"` |
| `endDate` | yes | string | `"2024-01-12"` |

Example:

```json
{
  "action": "finance.nyfed_reference_rate_sofr2.get",
  "inputs": {
    "startDate": "2024-01-02",
    "endDate": "2024-01-12"
  }
}
```

## Site map

Crawled 1 page(s) on https://markets.newyorkfed.org.

