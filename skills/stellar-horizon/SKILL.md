# Stellar Horizon

The Stellar payments network through its official Horizon service: recent ledgers, current transaction fees and issued assets such as dollar stablecoins.

- **Category:** finance
- **Website:** https://developers.stellar.org/docs/data/apis/horizon
- **API:** https://horizon.stellar.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current network fee statistics

`finance.stellar_horizon_chain.list` · `GET /fee_stats` · passed 3/3 live tests, ~34 ms

Example:

```json
{
  "action": "finance.stellar_horizon_chain.list",
  "inputs": {}
}
```

### Most recent ledgers with transaction counts and fees

`finance.stellar_horizon_chain2.list` · `GET /ledgers` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `3` |
| `order` | yes | string | `"desc"` |

Example:

```json
{
  "action": "finance.stellar_horizon_chain2.list",
  "inputs": {
    "limit": 3,
    "order": "desc"
  }
}
```

### Issued assets by code, with holders and amounts

`finance.stellar_horizon_assets.list` · `GET /assets` · passed 3/3 live tests, ~220 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `asset_code` | yes | string | `"USDC"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "finance.stellar_horizon_assets.list",
  "inputs": {
    "asset_code": "USDC",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://developers.stellar.org.
Forms found: 1 (0 search).
Publishes llms.txt.

