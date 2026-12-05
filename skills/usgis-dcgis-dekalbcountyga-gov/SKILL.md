# dcgis.dekalbcountyga.gov

Public records and map data published by dcgis.dekalbcountyga.gov in the United States: Planning Applications, Building Permit Applications, Flood Zones and Hydrologic Data.

- **Category:** government
- **Website:** https://dcgis.dekalbcountyga.gov/mapping/rest/services
- **API:** https://dcgis.dekalbcountyga.gov/mapping/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by dcgis.dekalbcountyga.gov

`government.usgis_dcgis_dekalbco_services.list` · `GET /services` · passed 3/3 live tests, ~762 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dcgis_dekalbco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Planning Applications (dcgis.dekalbcountyga.gov)

`government.usgis_dcgis_dekalbco_top1.get` · `GET /services/Planning_Applications/FeatureServer/0/query` · passed 3/3 live tests, ~305 ms

DeKalb County planning and zoning permit applications and reviews updated hourly from Infor.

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
  "action": "government.usgis_dcgis_dekalbco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Building Permit Applications (dcgis.dekalbcountyga.gov)

`government.usgis_dcgis_dekalbco_top2.get` · `GET /services/Building_Permit_Applications/FeatureServer/0/query` · passed 3/3 live tests, ~616 ms

DeKalb County building permit applications and reviews updated hourly from Infor.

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
  "action": "government.usgis_dcgis_dekalbco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Flood Zones and Hydrologic Data (dcgis.dekalbcountyga.gov)

`government.usgis_dcgis_dekalbco_top3.get` · `GET /services/Flood/FeatureServer/0/query` · passed 3/3 live tests, ~1188 ms

Comprehensive flood hazard and hydrologic feature layers for DeKalb County, Georgia, supporting flood risk and infrastructure analysis, local flood studies, and regulatory flood zone management.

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
  "action": "government.usgis_dcgis_dekalbco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by dcgis.dekalbcountyga.gov

`government.usgis_dcgis_dekalbco_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Planning_Applications"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_dcgis_dekalbco_rows.get",
  "inputs": {
    "service": "Planning_Applications",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://dcgis.dekalbcountyga.gov.

