# Koios Cardano

The Cardano blockchain through the community-run Koios service: chain tip, supply totals and epoch information.

- **Category:** finance
- **Website:** https://api.koios.rest/
- **API:** https://api.koios.rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest block, epoch and slot

`finance.koios_cardano_chain.get` · `GET /api/v1/tip` · passed 3/3 live tests, ~310 ms

Example:

```json
{
  "action": "finance.koios_cardano_chain.get",
  "inputs": {}
}
```

### Circulating supply, treasury, reserves and rewards for an epoch

`finance.koios_cardano_chain.list` · `GET /api/v1/totals` · passed 3/3 live tests, ~1015 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `_epoch_no` | yes | integer | `500` |

Example:

```json
{
  "action": "finance.koios_cardano_chain.list",
  "inputs": {
    "_epoch_no": 500
  }
}
```

### An epoch's dates, fees, transaction count and active stake

`finance.koios_cardano_chain2.get` · `GET /api/v1/epoch_info` · passed 3/3 live tests, ~287 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `_epoch_no` | yes | integer | `500` |

Example:

```json
{
  "action": "finance.koios_cardano_chain2.get",
  "inputs": {
    "_epoch_no": 500
  }
}
```

## Site map

Crawled 1 page(s) on https://api.koios.rest.

