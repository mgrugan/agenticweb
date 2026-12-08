# DolarApi Argentina

The many dollar exchange rates used in Argentina (official, blue, MEP, CCL, crypto and more) plus other currencies against the peso.

- **Category:** finance
- **Website:** https://dolarapi.com/docs/
- **API:** https://dolarapi.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### All Argentine dollar rates, buy and sell

`finance.dolarapi_argentina_fx.list` · `GET /v1/dolares` · passed 3/3 live tests, ~68 ms

Example:

```json
{
  "action": "finance.dolarapi_argentina_fx.list",
  "inputs": {}
}
```

### Other currencies against the Argentine peso

`finance.dolarapi_argentina_fx2.list` · `GET /v1/cotizaciones` · passed 3/3 live tests, ~36 ms

Example:

```json
{
  "action": "finance.dolarapi_argentina_fx2.list",
  "inputs": {}
}
```

### One dollar rate

`finance.dolarapi_argentina_fx.get` · `GET /v1/dolares/{type}` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `type` | yes | string | `"blue"` |

Example:

```json
{
  "action": "finance.dolarapi_argentina_fx.get",
  "inputs": {
    "type": "blue"
  }
}
```

## Site map

Crawled 3 page(s) on https://dolarapi.com.
Publishes llms.txt.

