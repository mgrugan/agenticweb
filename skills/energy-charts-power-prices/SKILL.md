# Energy-Charts Power Prices

Day-ahead wholesale electricity prices for European bidding zones, from Fraunhofer ISE's Energy-Charts.

- **Category:** finance
- **Website:** https://api.energy-charts.info/
- **API:** https://api.energy-charts.info
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Hourly day-ahead electricity prices for a zone

`finance.energy_charts_power_power.get` · `GET /price` · passed 3/3 live tests, ~538 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `bzn` | yes | string | `"DE-LU"` |
| `start` | no | string |  |
| `end` | no | string |  |

Example:

```json
{
  "action": "finance.energy_charts_power_power.get",
  "inputs": {
    "bzn": "DE-LU"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.energy-charts.info.
Publishes llms.txt.

