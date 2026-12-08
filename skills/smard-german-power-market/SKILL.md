# SMARD (German Electricity Market Data)

The German grid regulator's electricity market data: hourly national electricity consumption and day-ahead wholesale prices for the Germany/Luxembourg zone.

- **Category:** data
- **Website:** https://www.smard.de/en/user-guide
- **API:** https://www.smard.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the weeks (as timestamps) with hourly wholesale price data

`data.smard_german_power_m_electricity.get` · `GET /app/chart_data/4169/DE-LU/index_hour.json` · passed 3/3 live tests, ~369 ms

Example:

```json
{
  "action": "data.smard_german_power_m_electricity.get",
  "inputs": {}
}
```

### List the weeks (as timestamps) with hourly consumption data

`data.smard_german_power_m_electricity2.get` · `GET /app/chart_data/410/DE/index_hour.json` · passed 3/3 live tests, ~323 ms

Example:

```json
{
  "action": "data.smard_german_power_m_electricity2.get",
  "inputs": {}
}
```

### Get hourly day-ahead wholesale prices (EUR/MWh) for one week

`data.smard_german_power_m_electricity3.get` · `GET /app/chart_data/4169/DE-LU/4169_DE-LU_hour_{timestamp}.json` · passed 3/3 live tests, ~327 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `timestamp` | yes | integer | `1764543600000` |

Example:

```json
{
  "action": "data.smard_german_power_m_electricity3.get",
  "inputs": {
    "timestamp": 1764543600000
  }
}
```

### Get Germany's hourly electricity consumption (MWh) for one week

`data.smard_german_power_m_electricity4.get` · `GET /app/chart_data/410/DE/410_DE_hour_{timestamp}.json` · passed 3/3 live tests, ~263 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `timestamp` | yes | integer | `1764543600000` |

Example:

```json
{
  "action": "data.smard_german_power_m_electricity4.get",
  "inputs": {
    "timestamp": 1764543600000
  }
}
```

## Site map

Crawled 3 page(s) on https://www.smard.de.
Forms found: 6 (2 search).

