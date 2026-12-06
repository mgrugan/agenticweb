# Zaif Japan Markets

Zaif, a Japanese crypto exchange: prices in yen, order books and currency information.

- **Category:** finance
- **Website:** https://zaif-api-document.readthedocs.io/ja/latest/PublicAPI.html
- **API:** https://api.zaif.jp
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest price, high, low, volume, bid and ask

`finance.zaif_japan_markets_prices.get` · `GET /api/1/ticker/{pair}` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"btc_jpy"` |

Example:

```json
{
  "action": "finance.zaif_japan_markets_prices.get",
  "inputs": {
    "pair": "btc_jpy"
  }
}
```

### Last traded price

`finance.zaif_japan_markets_prices2.get` · `GET /api/1/last_price/{pair}` · passed 3/3 live tests, ~364 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"btc_jpy"` |

Example:

```json
{
  "action": "finance.zaif_japan_markets_prices2.get",
  "inputs": {
    "pair": "btc_jpy"
  }
}
```

### Trading rules for a pair

`finance.zaif_japan_markets_reference.get` · `GET /api/1/currency_pairs/{pair}` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"btc_jpy"` |

Example:

```json
{
  "action": "finance.zaif_japan_markets_reference.get",
  "inputs": {
    "pair": "btc_jpy"
  }
}
```

## Site map

Crawled 3 page(s) on https://zaif-api-document.readthedocs.io.
Forms found: 3 (3 search).

