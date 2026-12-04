# SMARD German Electricity Market Data

Hourly German electricity consumption from the Federal Network Agency: list the available weekly time blocks, then fetch the hourly values for one of them.

- **Category:** data
- **Website:** https://www.smard.de/en/user-guide
- **API:** https://www.smard.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the start timestamps of available weekly data blocks

`data.smard_power_market_energy.get` · `GET /app/chart_data/{filter}/DE/index_hour.json` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `filter` | yes | integer | `410` |

Example:

```json
{
  "action": "data.smard_power_market_energy.get",
  "inputs": {
    "filter": 410
  }
}
```

### Get hourly electricity consumption for one weekly block

`data.smard_power_market_energy2.get` · `GET /app/chart_data/410/DE/410_DE_hour_{timestamp}.json` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `timestamp` | yes | string | `"1764543600000"` |

Example:

```json
{
  "action": "data.smard_power_market_energy2.get",
  "inputs": {
    "timestamp": "1764543600000"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.smard.de.
Forms found: 6 (2 search).

