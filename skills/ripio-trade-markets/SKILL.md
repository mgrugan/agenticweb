# Ripio Trade Markets

Ripio Trade, a Latin American crypto exchange: prices for every pair, including pairs in Argentine pesos and Brazilian reais.

- **Category:** finance
- **Website:** https://apidocs.ripiotrade.co/
- **API:** https://api.ripio.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest price, bid, ask and volume for every pair

`finance.ripio_trade_markets_prices.list` · `GET /trade/public/tickers` · passed 3/3 live tests, ~208 ms

Example:

```json
{
  "action": "finance.ripio_trade_markets_prices.list",
  "inputs": {}
}
```

### All trading pairs with their rules

`finance.ripio_trade_markets_reference.list` · `GET /trade/public/pairs` · passed 3/3 live tests, ~208 ms

Example:

```json
{
  "action": "finance.ripio_trade_markets_reference.list",
  "inputs": {}
}
```

## Site map

Crawled 2 page(s) on https://apidocs.ripiotrade.co.

