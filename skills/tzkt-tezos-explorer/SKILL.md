# TzKT Tezos Explorer

The Tezos blockchain through the TzKT explorer: the latest block, network statistics such as supply and staking, and account balances.

- **Category:** finance
- **Website:** https://api.tzkt.io/
- **API:** https://api.tzkt.io
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest block, cycle and sync state

`finance.tzkt_tezos_explorer_chain.get` · `GET /v1/head` · passed 3/3 live tests, ~158 ms

Example:

```json
{
  "action": "finance.tzkt_tezos_explorer_chain.get",
  "inputs": {}
}
```

### Current supply, circulating amount, staked and burned totals

`finance.tzkt_tezos_explorer_chain2.get` · `GET /v1/statistics/current` · passed 3/3 live tests, ~172 ms

Example:

```json
{
  "action": "finance.tzkt_tezos_explorer_chain2.get",
  "inputs": {}
}
```

### An account's balance and activity counters

`finance.tzkt_tezos_explorer_accounts.get` · `GET /v1/accounts/{address}` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `address` | yes | string | `"tz1burnburnburnburnburnburnburjAYjjX"` |

Example:

```json
{
  "action": "finance.tzkt_tezos_explorer_accounts.get",
  "inputs": {
    "address": "tz1burnburnburnburnburnburnburjAYjjX"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.tzkt.io.

