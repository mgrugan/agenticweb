# Banco Central de Argentina

Official figures from Argentina's central bank: international reserves, the monetary base, interest rates and the official exchange rates of the peso.

- **Category:** finance
- **Website:** https://www.bcra.gob.ar/BCRAyVos/catalogo-de-APIs-banco-central.asp
- **API:** https://api.bcra.gob.ar
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of monetary variables with their latest values

`finance.bcra_argentina_monetary.list` · `GET /estadisticas/v4.0/Monetarias` · passed 3/3 live tests, ~419 ms

Example:

```json
{
  "action": "finance.bcra_argentina_monetary.list",
  "inputs": {}
}
```

### Latest official exchange rates for all currencies

`finance.bcra_argentina_fx.list` · `GET /estadisticascambiarias/v1.0/Cotizaciones` · passed 3/3 live tests, ~666 ms

Example:

```json
{
  "action": "finance.bcra_argentina_fx.list",
  "inputs": {}
}
```

### Recent history of one monetary variable

`finance.bcra_argentina_monetary.get` · `GET /estadisticas/v4.0/Monetarias/{id}` · passed 3/3 live tests, ~234 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `1` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.bcra_argentina_monetary.get",
  "inputs": {
    "id": 1,
    "limit": 5
  }
}
```

### Official exchange rate of one currency between two dates

`finance.bcra_argentina_fx.get` · `GET /estadisticascambiarias/v1.0/Cotizaciones/{currency}` · passed 3/3 live tests, ~340 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency` | yes | string | `"USD"` |
| `fechadesde` | yes | string | `"2024-01-02"` |
| `fechahasta` | yes | string | `"2024-01-12"` |

Example:

```json
{
  "action": "finance.bcra_argentina_fx.get",
  "inputs": {
    "currency": "USD",
    "fechadesde": "2024-01-02",
    "fechahasta": "2024-01-12"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.bcra.gob.ar.
Publishes llms.txt.

