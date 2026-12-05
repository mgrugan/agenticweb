# gisportal.hrsa.gov

Public records and map data published by gisportal.hrsa.gov in the United States: Health Care Service Delivery Sites.

- **Category:** government
- **Website:** https://gisportal.hrsa.gov/server/rest/services
- **API:** https://gisportal.hrsa.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisportal.hrsa.gov

`government.usgis_gisportal_hrsa_services.list` · `GET /services` · passed 3/3 live tests, ~536 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisportal_hrsa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Health Care Service Delivery Sites (gisportal.hrsa.gov)

`government.usgis_gisportal_hrsa_top1.get` · `GET /services/HealthCareFacilities/PrimaryHealthCareFacilities_FS/MapServer/0/query` · passed 3/3 live tests, ~162 ms

Montana (HCSD) Sites

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisportal_hrsa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisportal.hrsa.gov.

