# Costa Rica Ministry of Finance (Hacienda)

Costa Rican tax authority data: taxpayer status and registered activities by ID number, official dollar and euro exchange rates, and the CABYS goods and services catalogue with VAT rates.

- **Category:** government
- **Website:** https://api.hacienda.go.cr/docs/
- **API:** https://api.hacienda.go.cr
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Official US dollar buy and sell rate

`government.costa_rica_hacienda_fx.get` · `GET /indicadores/tc/dolar` · passed 3/3 live tests, ~306 ms

Example:

```json
{
  "action": "government.costa_rica_hacienda_fx.get",
  "inputs": {}
}
```

### Official dollar and euro reference rates

`government.costa_rica_hacienda_fx2.get` · `GET /indicadores/tc` · passed 3/3 live tests, ~1473 ms

Example:

```json
{
  "action": "government.costa_rica_hacienda_fx2.get",
  "inputs": {}
}
```

### Taxpayer status and economic activities by ID

`government.costa_rica_hacienda_taxpayers.get` · `GET /fe/ae` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `identificacion` | yes | string | `"3101000046"` |

Example:

```json
{
  "action": "government.costa_rica_hacienda_taxpayers.get",
  "inputs": {
    "identificacion": "3101000046"
  }
}
```

### Search the CABYS goods and services catalogue (with VAT rate)

`government.costa_rica_hacienda_tax_codes.search` · `GET /fe/cabys` · passed 3/3 live tests, ~153 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"arroz"` |

Example:

```json
{
  "action": "government.costa_rica_hacienda_tax_codes.search",
  "inputs": {
    "q": "arroz"
  }
}
```

## Site map

Crawled 3 page(s) on https://api.hacienda.go.cr.

