# Hong Kong Monetary Authority Data

Official Hong Kong market figures from the HKMA: interbank liquidity and the currency peg, HIBOR interest rates, and Hong Kong dollar exchange rates.

- **Category:** finance
- **Website:** https://apidocs.hkma.gov.hk/
- **API:** https://api.hkma.gov.hk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Daily interbank liquidity, HIBOR and peg figures

`finance.hkma_market_data_liquidity.get` · `GET /public/market-data-and-statistics/daily-monetary-statistics/daily-figures-interbank-liquidity` · passed 3/3 live tests, ~1519 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pagesize` | no | integer | `5` |

Example:

```json
{
  "action": "finance.hkma_market_data_liquidity.get",
  "inputs": {
    "pagesize": 5
  }
}
```

### Daily Hong Kong dollar exchange rates against major currencies

`finance.hkma_market_data_fx.get` · `GET /public/market-data-and-statistics/monthly-statistical-bulletin/er-ir/er-eeri-daily` · passed 3/3 live tests, ~310 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pagesize` | no | integer | `5` |

Example:

```json
{
  "action": "finance.hkma_market_data_fx.get",
  "inputs": {
    "pagesize": 5
  }
}
```

### Daily monetary base figures

`finance.hkma_market_data_liquidity2.get` · `GET /public/market-data-and-statistics/daily-monetary-statistics/daily-figures-monetary-base` · passed 3/3 live tests, ~372 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pagesize` | no | integer | `5` |

Example:

```json
{
  "action": "finance.hkma_market_data_liquidity2.get",
  "inputs": {
    "pagesize": 5
  }
}
```

### Daily HIBOR interest rates by tenor

`finance.hkma_market_data_hibor.get` · `GET /public/market-data-and-statistics/monthly-statistical-bulletin/er-ir/hk-interbank-ir-daily` · passed 3/3 live tests, ~413 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `segment` | yes | string | `"hibor.fixing"` |
| `pagesize` | no | integer | `5` |

Example:

```json
{
  "action": "finance.hkma_market_data_hibor.get",
  "inputs": {
    "segment": "hibor.fixing",
    "pagesize": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://apidocs.hkma.gov.hk.

