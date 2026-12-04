# Mindicador Chile

Chilean daily economic indicators used in accounting and contracts: UF, UTM, dollar and euro rates, CPI and the policy rate, today or on a past date.

- **Category:** finance
- **Website:** https://mindicador.cl/
- **API:** https://mindicador.cl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Today's values of all Chilean indicators

`finance.mindicador_chile_indicators.get` · `GET /api` · passed 3/3 live tests, ~752 ms

Example:

```json
{
  "action": "finance.mindicador_chile_indicators.get",
  "inputs": {}
}
```

### Last month of values for one indicator

`finance.mindicador_chile_indicators2.get` · `GET /api/{indicator}` · passed 3/3 live tests, ~2928 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `indicator` | yes | string | `"dolar"` |

Example:

```json
{
  "action": "finance.mindicador_chile_indicators2.get",
  "inputs": {
    "indicator": "dolar"
  }
}
```

### Value of an indicator on a date, or all values in a year

`finance.mindicador_chile_indicators3.get` · `GET /api/{indicator}/{date}` · passed 3/3 live tests, ~937 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `indicator` | yes | string | `"uf"` |
| `date` | yes | string | `"02-01-2024"` |

Example:

```json
{
  "action": "finance.mindicador_chile_indicators3.get",
  "inputs": {
    "indicator": "uf",
    "date": "02-01-2024"
  }
}
```

## Site map

Crawled 1 page(s) on https://mindicador.cl.

