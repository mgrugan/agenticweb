# ArgentinaDatos

Argentine reference data: monthly inflation, the UVA index, fixed-term deposit rates by bank and public holidays.

- **Category:** finance
- **Website:** https://argentinadatos.com/docs/
- **API:** https://api.argentinadatos.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Monthly inflation in Argentina since 1943

`finance.argentina_datos_inflation.get` · `GET /v1/finanzas/indices/inflacion` · passed 3/3 live tests, ~184 ms

Example:

```json
{
  "action": "finance.argentina_datos_inflation.get",
  "inputs": {}
}
```

### Daily UVA index values

`finance.argentina_datos_indices.get` · `GET /v1/finanzas/indices/uva` · passed 3/3 live tests, ~130 ms

Example:

```json
{
  "action": "finance.argentina_datos_indices.get",
  "inputs": {}
}
```

### Fixed-term deposit rates by bank

`finance.argentina_datos_rates.get` · `GET /v1/finanzas/tasas/plazoFijo` · passed 3/3 live tests, ~135 ms

Example:

```json
{
  "action": "finance.argentina_datos_rates.get",
  "inputs": {}
}
```

### Argentine public holidays for a year

`finance.argentina_datos_holidays.get` · `GET /v1/feriados/{year}` · passed 3/3 live tests, ~243 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2026` |

Example:

```json
{
  "action": "finance.argentina_datos_holidays.get",
  "inputs": {
    "year": 2026
  }
}
```

## Site map

Crawled 3 page(s) on https://argentinadatos.com.
Publishes llms.txt.

