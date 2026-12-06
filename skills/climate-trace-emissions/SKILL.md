# Climate TRACE Emissions

Independent greenhouse-gas emissions estimates from satellites and other data: totals by country and the individual power plants, factories and other sites that emit the most.

- **Category:** business
- **Website:** https://api.climatetrace.org/v6/swagger/index.html
- **API:** https://api.climatetrace.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Sector names that can be used as filters

`business.climate_trace_emissi_reference.list` · `GET /v6/definitions/sectors` · passed 3/3 live tests, ~121 ms

Example:

```json
{
  "action": "business.climate_trace_emissi_reference.list",
  "inputs": {}
}
```

### Total emissions for one or more countries

`business.climate_trace_emissi_emissions.list` · `GET /v6/country/emissions` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `countries` | yes | string | `"USA"` |
| `since` | no | integer |  |
| `to` | no | integer |  |

Example:

```json
{
  "action": "business.climate_trace_emissi_emissions.list",
  "inputs": {
    "countries": "USA"
  }
}
```

### Biggest emitting sites in a country and sector

`business.climate_trace_emissi_emissions2.list` · `GET /v6/assets` · passed 3/3 live tests, ~181 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `countries` | yes | string | `"USA"` |
| `sectors` | no | string |  |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "business.climate_trace_emissi_emissions2.list",
  "inputs": {
    "countries": "USA",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://api.climatetrace.org.

