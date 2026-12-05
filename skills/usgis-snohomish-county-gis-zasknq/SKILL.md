# Snohomish County GIS

Public records and map data published by Snohomish County GIS in the United States: CascadeIndustrialCtr, marysville city limits, Marysville Water Utility Infrastructure.

- **Category:** government
- **Website:** https://services2.arcgis.com/ZASkNq1SMoPvFBOv/arcgis/rest/services
- **API:** https://services2.arcgis.com/ZASkNq1SMoPvFBOv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Snohomish County GIS

`government.usgis_snohomish_coun_services.list` · `GET /services` · passed 3/3 live tests, ~467 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_snohomish_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CascadeIndustrialCtr (Snohomish County GIS)

`government.usgis_snohomish_coun_top1.get` · `GET /services/CascadeIndustrialCtr/FeatureServer/0/query` · passed 3/3 live tests, ~783 ms

Cascade Industrial Center- Marysville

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
  "action": "government.usgis_snohomish_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Marysville city limits (Snohomish County GIS)

`government.usgis_snohomish_coun_top2.get` · `GET /services/marysville_city_limits/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

City limits for the City of Marysville WA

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
  "action": "government.usgis_snohomish_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Marysville Water Utility Infrastructure (Snohomish County GIS)

`government.usgis_snohomish_coun_top3.get` · `GET /services/Marysville_Public_Water_Utilities_View/FeatureServer/59/query` · passed 3/3 live tests, ~121 ms

Geospatial dataset providing detailed mapping and attributes of Marysville's water utility infrastructure including mains, hydrants, lateral lines, and service areas.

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
  "action": "government.usgis_snohomish_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Snohomish County GIS

`government.usgis_snohomish_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CascadeIndustrialCtr"` |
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
  "action": "government.usgis_snohomish_coun_rows.get",
  "inputs": {
    "service": "CascadeIndustrialCtr",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

