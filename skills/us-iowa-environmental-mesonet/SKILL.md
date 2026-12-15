# Iowa Environmental Mesonet

Current and daily weather from airport and farm-belt station networks across the US, run by Iowa State University.

- **Category:** weather
- **Website:** https://mesonet.agron.iastate.edu/api/1/docs
- **API:** https://mesonet.agron.iastate.edu
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest observation for a station

`weather.us_iowa_environmenta_weather.get` · `GET /api/1/currents.json` · passed 3/3 live tests, ~91 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `station` | yes | string | `"DSM"` |

Example:

```json
{
  "action": "weather.us_iowa_environmenta_weather.get",
  "inputs": {
    "station": "DSM"
  }
}
```

### List stations in a network

`weather.us_iowa_environmenta_weather2.get` · `GET /api/1/network/{networkId}.json` · passed 3/3 live tests, ~66 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `networkId` | yes | string | `"IA_ASOS"` |

Example:

```json
{
  "action": "weather.us_iowa_environmenta_weather2.get",
  "inputs": {
    "networkId": "IA_ASOS"
  }
}
```

### Daily high, low and precipitation for a station

`weather.us_iowa_environmenta_weather3.get` · `GET /api/1/daily.json` · passed 3/3 live tests, ~1325 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `station` | yes | string | `"DSM"` |
| `network` | yes | string | `"IA_ASOS"` |
| `date` | yes | string | `"2026-11-01"` |

Example:

```json
{
  "action": "weather.us_iowa_environmenta_weather3.get",
  "inputs": {
    "station": "DSM",
    "network": "IA_ASOS",
    "date": "2026-11-01"
  }
}
```

## Site map

Crawled 1 page(s) on https://mesonet.agron.iastate.edu.

