# Ultrasound Money (Ethereum supply)

Ethereum's money supply mechanics from ultrasound.money: how much ether exists, where it sits, and the current network fee level.

- **Category:** finance
- **Website:** https://ultrasound.money/
- **API:** https://ultrasound.money
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Ether supply split into its parts (execution, beacon balances, deposits)

`finance.ultrasound_money_eth_supply.list` · `GET /api/v2/fees/eth-supply-parts` · passed 3/3 live tests, ~120 ms

Example:

```json
{
  "action": "finance.ultrasound_money_eth_supply.list",
  "inputs": {}
}
```

### Current base fee per gas

`finance.ultrasound_money_eth_fees.list` · `GET /api/v2/fees/base-fee-per-gas` · passed 3/3 live tests, ~124 ms

Example:

```json
{
  "action": "finance.ultrasound_money_eth_fees.list",
  "inputs": {}
}
```

## Site map

Crawled 2 page(s) on https://ultrasound.money.

