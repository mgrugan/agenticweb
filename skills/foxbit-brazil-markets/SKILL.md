# Foxbit Brazil Markets

Foxbit, a Brazilian crypto exchange: markets priced in Brazilian reais with 24-hour statistics and the list of supported currencies.

- **Category:** finance
- **Website:** https://docs.foxbit.com.br/rest/v3/
- **API:** https://api.foxbit.com.br
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### All markets with their trading rules

`finance.foxbit_brazil_market_reference.list` · `GET /rest/v3/markets` · passed 3/3 live tests, ~125 ms

Example:

```json
{
  "action": "finance.foxbit_brazil_market_reference.list",
  "inputs": {}
}
```

### Supported currencies

`finance.foxbit_brazil_market_reference2.list` · `GET /rest/v3/currencies` · passed 3/3 live tests, ~106 ms

Example:

```json
{
  "action": "finance.foxbit_brazil_market_reference2.list",
  "inputs": {}
}
```

### 24-hour price statistics for a market

`finance.foxbit_brazil_market_prices.get` · `GET /rest/v3/markets/{market}/ticker/24hr` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `market` | yes | string | `"btcbrl"` |

Example:

```json
{
  "action": "finance.foxbit_brazil_market_prices.get",
  "inputs": {
    "market": "btcbrl"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.foxbit.com.br.

