# WHO Global Health Observatory

The World Health Organization's list of health indicators and its country code list with WHO regions, for building health dashboards.

- **Category:** health
- **Website:** https://www.who.int/data/gho/info/gho-odata-api
- **API:** https://ghoapi.azureedge.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all WHO health indicators with their codes

`health.who_global_health_ob_indicators.get` · `GET /api/Indicator` · passed 3/3 live tests, ~600 ms

Example:

```json
{
  "action": "health.who_global_health_ob_indicators.get",
  "inputs": {}
}
```

### List WHO country codes and regions

`health.who_global_health_ob_reference.list` · `GET /api/DIMENSION/COUNTRY/DimensionValues` · passed 3/3 live tests, ~12 ms

Example:

```json
{
  "action": "health.who_global_health_ob_reference.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://www.who.int.

