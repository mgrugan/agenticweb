# India MoSPI Official Statistics

India's official consumer price index, labour force survey (employment, unemployment, wages) and national accounts (GDP and its components) from the Ministry of Statistics.

- **Category:** data
- **Website:** https://www.mospi.gov.in/
- **API:** https://api.mospi.gov.in
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get India's consumer price index and inflation by state, sector and group

`data.india_mospi_statisti_prices.get` · `GET /api/cpi/getCPIIndex` · passed 3/3 live tests, ~1011 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base_year` | yes | string | `"2012"` |
| `series` | yes | string | `"Current"` |
| `year` | no | string |  |
| `limit` | no | integer | `5` |
| `Format` | no | string |  |

Example:

```json
{
  "action": "data.india_mospi_statisti_prices.get",
  "inputs": {
    "base_year": "2012",
    "series": "Current",
    "limit": 5
  }
}
```

### Get labour force survey results (participation, unemployment, wages)

`data.india_mospi_statisti_labour.get` · `GET /api/plfs/getData` · passed 3/3 live tests, ~720 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `indicator_code` | yes | integer | `3` |
| `frequency_code` | yes | integer | `1` |
| `limit` | no | integer | `5` |
| `Format` | no | string |  |

Example:

```json
{
  "action": "data.india_mospi_statisti_labour.get",
  "inputs": {
    "indicator_code": 3,
    "frequency_code": 1,
    "limit": 5
  }
}
```

### Get India's national accounts figures (GDP, GVA and components)

`data.india_mospi_statisti_gdp.get` · `GET /api/nas/getNASData` · passed 3/3 live tests, ~706 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `series` | yes | string | `"Current"` |
| `frequency_code` | yes | string | `"Annually"` |
| `indicator_code` | yes | integer | `1` |
| `limit` | no | integer | `5` |
| `Format` | no | string |  |

Example:

```json
{
  "action": "data.india_mospi_statisti_gdp.get",
  "inputs": {
    "series": "Current",
    "frequency_code": "Annually",
    "indicator_code": 1,
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.mospi.gov.in.

