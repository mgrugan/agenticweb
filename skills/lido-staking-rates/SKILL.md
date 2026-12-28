# Lido Staking Rates

The current yield on staked ether from Lido, the largest Ethereum staking service.

- **Category:** finance
- **Website:** https://docs.lido.fi/integrations/api/
- **API:** https://eth-api.lido.fi
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest stETH annual yield

`finance.lido_staking_rates_staking.get` · `GET /v1/protocol/steth/apr/last` · passed 3/3 live tests, ~22 ms

Example:

```json
{
  "action": "finance.lido_staking_rates_staking.get",
  "inputs": {}
}
```

### Seven-day average stETH annual yield with the daily values

`finance.lido_staking_rates_staking2.get` · `GET /v1/protocol/steth/apr/sma` · passed 3/3 live tests, ~216 ms

Example:

```json
{
  "action": "finance.lido_staking_rates_staking2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://docs.lido.fi.
Publishes llms.txt.

