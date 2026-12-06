# Elexon Insights (GB electricity market)

Great Britain electricity system data: generation by fuel type right now and over the last day, and national demand by half hour.

- **Category:** data
- **Website:** https://bmrs.elexon.co.uk/api-documentation
- **API:** https://data.elexon.co.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get current generation by fuel type

`data.elexon_bmrs_energy.get` · `GET /bmrs/api/v1/generation/outturn/current` · passed 3/3 live tests, ~148 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | no | string |  |

Example:

```json
{
  "action": "data.elexon_bmrs_energy.get",
  "inputs": {}
}
```

### Get generation by fuel type for the last 24 hours

`data.elexon_bmrs_energy2.get` · `GET /bmrs/api/v1/generation/outturn/summary` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `includeNegativeGeneration` | no | boolean |  |
| `format` | no | string |  |

Example:

```json
{
  "action": "data.elexon_bmrs_energy2.get",
  "inputs": {}
}
```

### Get half-hourly national demand for a date range

`data.elexon_bmrs_energy3.get` · `GET /bmrs/api/v1/demand/outturn` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `settlementDateFrom` | yes | string | `"2026-12-01"` |
| `settlementDateTo` | yes | string | `"2026-12-01"` |
| `format` | no | string |  |

Example:

```json
{
  "action": "data.elexon_bmrs_energy3.get",
  "inputs": {
    "settlementDateFrom": "2026-12-01",
    "settlementDateTo": "2026-12-01"
  }
}
```

## Site map

Crawled 1 page(s) on https://bmrs.elexon.co.uk.

