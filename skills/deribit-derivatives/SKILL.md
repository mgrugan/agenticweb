# Deribit Derivatives Data

Live crypto derivatives data from Deribit, the largest crypto options exchange: index prices, perpetual and futures quotes, funding and historical volatility.

- **Category:** finance
- **Website:** https://docs.deribit.com/
- **API:** https://www.deribit.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current index price

`finance.deribit_derivatives_index.get` · `GET /api/v2/public/get_index_price` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `index_name` | yes | string | `"btc_usd"` |

Example:

```json
{
  "action": "finance.deribit_derivatives_index.get",
  "inputs": {
    "index_name": "btc_usd"
  }
}
```

### Quote, mark price, open interest and funding for an instrument

`finance.deribit_derivatives_derivatives.get` · `GET /api/v2/public/ticker` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `instrument_name` | yes | string | `"BTC-PERPETUAL"` |

Example:

```json
{
  "action": "finance.deribit_derivatives_derivatives.get",
  "inputs": {
    "instrument_name": "BTC-PERPETUAL"
  }
}
```

### Hourly realised volatility of a currency over the past two weeks

`finance.deribit_derivatives_volatility.get` · `GET /api/v2/public/get_historical_volatility` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency` | yes | string | `"BTC"` |

Example:

```json
{
  "action": "finance.deribit_derivatives_volatility.get",
  "inputs": {
    "currency": "BTC"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.deribit.com.
Publishes llms.txt.

## Not used

- `/api/v2/public/get_book_summary_by_currency`: failed live test: response exceeds 1000000 bytes

