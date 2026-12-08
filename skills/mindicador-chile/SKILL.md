# Mindicador Chile

Chilean daily economic indicators used in accounting and contracts: UF, UTM, dollar and euro rates, CPI and the policy rate, today or on a past date.

- **Category:** finance
- **Website:** https://mindicador.cl/
- **API:** https://mindicador.cl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Today's values of all Chilean indicators

`finance.mindicador_chile_indicators.get` · `GET /api` · passed 3/3 live tests, ~202 ms

Example:

```json
{
  "action": "finance.mindicador_chile_indicators.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://mindicador.cl.

## Not used

- `/api/{indicator}`: failed live test: timeout
- `/api/{indicator}/{date}`: failed live test: timeout

