# mempool.space Bitcoin

Live Bitcoin network data: recommended transaction fees, the size of the transaction backlog, mining pools, difficulty and the bitcoin price.

- **Category:** finance
- **Website:** https://mempool.space/docs/api/rest
- **API:** https://mempool.space
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Recommended transaction fees right now

`finance.mempool_space_bitcoi_fees.get` · `GET /api/v1/fees/recommended` · passed 3/3 live tests, ~107 ms

Example:

```json
{
  "action": "finance.mempool_space_bitcoi_fees.get",
  "inputs": {}
}
```

### Size of the pending transaction backlog

`finance.mempool_space_bitcoi_network.get` · `GET /api/mempool` · passed 3/3 live tests, ~108 ms

Example:

```json
{
  "action": "finance.mempool_space_bitcoi_network.get",
  "inputs": {}
}
```

### Current bitcoin price in major currencies

`finance.mempool_space_bitcoi_prices.list` · `GET /api/v1/prices` · passed 3/3 live tests, ~108 ms

Example:

```json
{
  "action": "finance.mempool_space_bitcoi_prices.list",
  "inputs": {}
}
```

### Mining pools ranked by blocks found

`finance.mempool_space_bitcoi_mining.get` · `GET /api/v1/mining/pools/{period}` · passed 3/3 live tests, ~108 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `period` | yes | string | `"1w"` |

Example:

```json
{
  "action": "finance.mempool_space_bitcoi_mining.get",
  "inputs": {
    "period": "1w"
  }
}
```

### Bitcoin price at a past moment

`finance.mempool_space_bitcoi_prices.get` · `GET /api/v1/historical-price` · passed 3/3 live tests, ~261 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency` | yes | string | `"USD"` |
| `timestamp` | yes | integer | `1705276800` |

Example:

```json
{
  "action": "finance.mempool_space_bitcoi_prices.get",
  "inputs": {
    "currency": "USD",
    "timestamp": 1705276800
  }
}
```

## Site map

Crawled 1 page(s) on https://mempool.space.

