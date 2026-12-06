# Diario Oficial de la Federación (Mexico)

Mexico's official gazette: the notices published on a date and the day's official indicators (FIX exchange rate, UDIS, TIIE rates) that companies must use.

- **Category:** government
- **Website:** https://sidof.segob.gob.mx/
- **API:** https://sidof.segob.gob.mx
- **robots.txt:** 101 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Official exchange rate, UDIS and TIIE published on a date

`government.mexico_dof_fx.get` · `GET /dof/sidof/indicadores/{date}` · passed 3/3 live tests, ~269 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"02-01-2024"` |

Example:

```json
{
  "action": "government.mexico_dof_fx.get",
  "inputs": {
    "date": "02-01-2024"
  }
}
```

## Site map

Crawled 3 page(s) on https://sidof.segob.gob.mx.
Forms found: 5 (0 search).

## Not used

- `/dof/sidof/notas/{date}`: failed live test: HTTP 406

