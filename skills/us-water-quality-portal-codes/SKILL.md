# Water Quality Portal: Reference Codes

Look up the state, county and measurement-type codes used by the national Water Quality Portal (EPA and USGS).

- **Category:** science
- **Website:** https://www.waterqualitydata.us/webservices_documentation/
- **API:** https://www.waterqualitydata.us
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Groups of water measurements

`science.us_water_quality_por_codes.get` · `GET /Codes/characteristictype` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `mimeType` | yes | string | `"json"` |

Example:

```json
{
  "action": "science.us_water_quality_por_codes.get",
  "inputs": {
    "mimeType": "json"
  }
}
```

### County codes for a state

`science.us_water_quality_por_codes2.get` · `GET /Codes/countycode` · passed 3/3 live tests, ~46 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `statecode` | yes | string | `"US:10"` |
| `mimeType` | yes | string | `"json"` |

Example:

```json
{
  "action": "science.us_water_quality_por_codes2.get",
  "inputs": {
    "statecode": "US:10",
    "mimeType": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.waterqualitydata.us.
Forms found: 2 (0 search).

