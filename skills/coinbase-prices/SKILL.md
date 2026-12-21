# Coinbase Prices

Current and past cryptocurrency prices from Coinbase in any major currency, plus crypto and fiat exchange rates.

- **Category:** finance
- **Website:** https://docs.cdp.coinbase.com/coinbase-app/track-apis/prices
- **API:** https://api.coinbase.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Exchange rates of one currency against all crypto and fiat currencies

`finance.coinbase_prices_fx.list` · `GET /v2/exchange-rates` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency` | no | string |  |

Example:

```json
{
  "action": "finance.coinbase_prices_fx.list",
  "inputs": {}
}
```

### List of fiat currencies Coinbase supports

`finance.coinbase_prices_fx2.list` · `GET /v2/currencies` · passed 3/3 live tests, ~74 ms

Example:

```json
{
  "action": "finance.coinbase_prices_fx2.list",
  "inputs": {}
}
```

### Current price of a cryptocurrency, or its price on a past day

`finance.coinbase_prices_prices.get` · `GET /v2/prices/{pair}/spot` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"BTC-USD"` |
| `date` | no | string |  |

Example:

```json
{
  "action": "finance.coinbase_prices_prices.get",
  "inputs": {
    "pair": "BTC-USD"
  }
}
```

### Current price to buy a cryptocurrency on Coinbase

`finance.coinbase_prices_prices2.get` · `GET /v2/prices/{pair}/buy` · passed 3/3 live tests, ~222 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"ETH-USD"` |

Example:

```json
{
  "action": "finance.coinbase_prices_prices2.get",
  "inputs": {
    "pair": "ETH-USD"
  }
}
```

### Price of a cryptocurrency on a past day

`finance.coinbase_prices_prices3.get` · `GET /v2/prices/{pair}/spot` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"BTC-USD"` |
| `date` | yes | string | `"2024-01-15"` |

Example:

```json
{
  "action": "finance.coinbase_prices_prices3.get",
  "inputs": {
    "pair": "BTC-USD",
    "date": "2024-01-15"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.cdp.coinbase.com.
Publishes llms.txt.

