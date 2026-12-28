# USGS Water Services (streamflow and groundwater)

Get current and daily river flow, gauge height and other readings from US Geological Survey monitoring sites.

- **Category:** science
- **Website:** https://waterservices.usgs.gov/
- **API:** https://waterservices.usgs.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Daily mean values for a monitoring site over a date range

`science.us_usgs_water_servic_water.get` · `GET /nwis/dv/` · passed 3/3 live tests, ~4999 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `sites` | yes | string | `"01646500"` |
| `parameterCd` | yes | string | `"00060"` |
| `startDT` | yes | string | `"2024-01-01"` |
| `endDT` | yes | string | `"2024-01-05"` |

Example:

```json
{
  "action": "science.us_usgs_water_servic_water.get",
  "inputs": {
    "format": "json",
    "sites": "01646500",
    "parameterCd": "00060",
    "startDT": "2024-01-01",
    "endDT": "2024-01-05"
  }
}
```

## Site map

Crawled 3 page(s) on https://waterservices.usgs.gov.
Forms found: 2 (2 search).

## Not used

- `/nwis/iv/`: failed live test: fetch failed

