# India MoSPI Statistics

Indian official statistics: the consumer price index and wholesale price index by month, for indexation and inflation adjustments.

- **Category:** government
- **Website:** https://www.mospi.gov.in/
- **API:** https://api.mospi.gov.in
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Indian wholesale price index by item

`government.india_mospi_inflation.list` · `GET /api/wpi/getWpiRecords` · passed 3/3 live tests, ~347 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | no | integer |  |
| `month_code` | no | integer |  |
| `Format` | yes | string | `"JSON"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "government.india_mospi_inflation.list",
  "inputs": {
    "Format": "JSON",
    "limit": 3
  }
}
```

### Indian consumer price index and inflation

`government.india_mospi_inflation.get` · `GET /api/cpi/getCPIIndex` · passed 3/3 live tests, ~264 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base_year` | yes | string | `"2012"` |
| `series` | yes | string | `"Current"` |
| `year` | no | integer |  |
| `month_code` | no | integer |  |
| `state_code` | no | integer |  |
| `group_code` | no | integer |  |
| `sector_code` | no | integer |  |
| `Format` | yes | string | `"JSON"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "government.india_mospi_inflation.get",
  "inputs": {
    "base_year": "2012",
    "series": "Current",
    "Format": "JSON",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://www.mospi.gov.in.

