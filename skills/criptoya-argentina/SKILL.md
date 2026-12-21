# CriptoYa Argentina

Every Argentine dollar rate in one place (official, blue, MEP, CCL, crypto dollar, wholesale) plus crypto prices across local exchanges.

- **Category:** finance
- **Website:** https://criptoya.com/api
- **API:** https://criptoya.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### All Argentine dollar rates with daily change

`finance.criptoya_argentina_fx.get` · `GET /api/dolar` · passed 3/3 live tests, ~285 ms

Example:

```json
{
  "action": "finance.criptoya_argentina_fx.get",
  "inputs": {}
}
```

### A coin's buy and sell price on each exchange

`finance.criptoya_argentina_crypto.get` · `GET /api/{coin}/{fiat}/1` · passed 3/3 live tests, ~284 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `coin` | yes | string | `"BTC"` |
| `fiat` | yes | string | `"ARS"` |

Example:

```json
{
  "action": "finance.criptoya_argentina_crypto.get",
  "inputs": {
    "coin": "BTC",
    "fiat": "ARS"
  }
}
```

## Site map

Crawled 3 page(s) on https://criptoya.com.

