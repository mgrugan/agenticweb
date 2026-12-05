# USDA Snow and Water Data (SNOTEL / AWDB)

Get snowpack, precipitation and temperature readings from USDA mountain snow stations.

- **Category:** weather
- **Website:** https://wcc.sc.egov.usda.gov/awdbRestApi/swagger-ui/index.html
- **API:** https://wcc.sc.egov.usda.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Station details

`weather.us_usda_snotel_awdb_snow.list` · `GET /awdbRestApi/services/v1/stations` · passed 3/3 live tests, ~512 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `stationTriplets` | yes | string | `"302:OR:SNTL"` |

Example:

```json
{
  "action": "weather.us_usda_snotel_awdb_snow.list",
  "inputs": {
    "stationTriplets": "302:OR:SNTL"
  }
}
```

### Daily readings for a station

`weather.us_usda_snotel_awdb_snow.get` · `GET /awdbRestApi/services/v1/data` · passed 3/3 live tests, ~309 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `stationTriplets` | yes | string | `"302:OR:SNTL"` |
| `elements` | yes | string | `"WTEQ"` |
| `duration` | yes | string | `"DAILY"` |
| `beginDate` | yes | string | `"2024-01-01"` |
| `endDate` | yes | string | `"2024-01-05"` |

Example:

```json
{
  "action": "weather.us_usda_snotel_awdb_snow.get",
  "inputs": {
    "stationTriplets": "302:OR:SNTL",
    "elements": "WTEQ",
    "duration": "DAILY",
    "beginDate": "2024-01-01",
    "endDate": "2024-01-05"
  }
}
```

## Site map

Crawled 1 page(s) on https://wcc.sc.egov.usda.gov.

