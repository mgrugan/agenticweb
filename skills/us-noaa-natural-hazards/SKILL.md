# NOAA Natural Hazards Database (historical tsunamis, earthquakes, volcanoes)

NOAA's global historical database of significant earthquakes, tsunamis and volcanoes going back thousands of years, with dates, places, sizes and deaths.

- **Category:** science
- **Website:** https://www.ngdc.noaa.gov/hazel/view/swagger
- **API:** https://www.ngdc.noaa.gov
- **robots.txt:** 62 rules apply, crawl delay 60s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Significant historical earthquakes by year and country

`science.us_noaa_natural_haza_earthquakes.list` · `GET /hazel/hazard-service/api/v1/earthquakes` · passed 3/3 live tests, ~1719 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `minYear` | yes | integer | `1906` |
| `maxYear` | yes | integer | `1906` |
| `country` | no | string |  |

Example:

```json
{
  "action": "science.us_noaa_natural_haza_earthquakes.list",
  "inputs": {
    "minYear": 1906,
    "maxYear": 1906
  }
}
```

### Historical tsunami events by year

`science.us_noaa_natural_haza_tsunamis.list` · `GET /hazel/hazard-service/api/v1/tsunamis/events` · passed 3/3 live tests, ~446 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `minYear` | yes | integer | `2010` |
| `maxYear` | yes | integer | `2011` |
| `country` | no | string |  |

Example:

```json
{
  "action": "science.us_noaa_natural_haza_tsunamis.list",
  "inputs": {
    "minYear": 2010,
    "maxYear": 2011
  }
}
```

### Volcanoes of a country

`science.us_noaa_natural_haza_volcanoes.list` · `GET /hazel/hazard-service/api/v1/volcanoes` · passed 3/3 live tests, ~494 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"United States"` |
| `itemsPerPage` | yes | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "science.us_noaa_natural_haza_volcanoes.list",
  "inputs": {
    "country": "United States",
    "itemsPerPage": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.ngdc.noaa.gov.

