# Argentina Central Bank (BCRA)

Official data from Argentina's central bank: the list of banks, official exchange rates against the peso and the main monetary indicators.

- **Category:** finance
- **Website:** https://www.bcra.gob.ar/BCRAyVos/catalogo-de-APIs-banco-central.asp
- **API:** https://api.bcra.gob.ar
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Banks in Argentina with their entity codes

`finance.argentina_bcra_banks.list` · `GET /cheques/v1.0/entidades` · passed 3/3 live tests, ~232 ms

Example:

```json
{
  "action": "finance.argentina_bcra_banks.list",
  "inputs": {}
}
```

### Latest official exchange rates against the Argentine peso

`finance.argentina_bcra_exchange_rates.list` · `GET /estadisticascambiarias/v1.0/Cotizaciones` · passed 3/3 live tests, ~700 ms

Example:

```json
{
  "action": "finance.argentina_bcra_exchange_rates.list",
  "inputs": {}
}
```

### Main monetary indicators (reserves, policy rate, monetary base) with latest v…

`finance.argentina_bcra_indicators.list` · `GET /estadisticas/v4.0/Monetarias` · passed 3/3 live tests, ~269 ms

Main monetary indicators (reserves, policy rate, monetary base) with latest values

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.argentina_bcra_indicators.list",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.bcra.gob.ar.
Publishes llms.txt.

