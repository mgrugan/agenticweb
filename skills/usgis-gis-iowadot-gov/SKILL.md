# Iowa Department of Transportation - Office of Maintenance

Public records and map data published by Iowa Department of Transportation - Office of Maintenance in the United States: Culverts (Portal), Road Network (Portal), Crash Data.

- **Category:** government
- **Website:** https://gis.iowadot.gov/agshost/rest/services
- **API:** https://gis.iowadot.gov/agshost/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa Department of Transportation - O…

`government.usgis_gis_iowadot_services.list` · `GET /services` · passed 3/3 live tests, ~113 ms

List the map data services published by Iowa Department of Transportation - Office of Maintenance

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_iowadot_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Culverts (Portal) (Iowa Department of Transportation - Office of Maintenance)

`government.usgis_gis_iowadot_top1.get` · `GET /services/Maintenance/Culverts_Data/FeatureServer/0/query` · passed 3/3 live tests, ~4436 ms

Culvert inventory for the Iowa Department of Transportation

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
  "action": "government.usgis_gis_iowadot_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Network (Portal) (Iowa Department of Transportation - Office of Maintena…

`government.usgis_gis_iowadot_top2.get` · `GET /services/RAMS/Road_Network/FeatureServer/0/query` · passed 3/3 live tests, ~298 ms

All routes in the State of Iowa including Federal, State, County, Municipal, Institutional and Ramp systems.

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
  "action": "government.usgis_gis_iowadot_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Crash Data (Iowa Department of Transportation - Office of Maintenance)

`government.usgis_gis_iowadot_top3.get` · `GET /services/Traffic_Safety/Crash_Data/FeatureServer/0/query` · passed 3/3 live tests, ~309 ms

General crash-wide data from the prior 10 years in the State of Iowa.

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
  "action": "government.usgis_gis_iowadot_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.iowadot.gov.

