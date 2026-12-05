# Whiteside County IL GIS

Public records and map data published by Whiteside County IL GIS in the United States: IncentiveZones, Tax Parcels - Whiteside County, Site Address Points - Whiteside County.

- **Category:** government
- **Website:** https://services.arcgis.com/l0M0OC6J9QAHCiGx/arcgis/rest/services
- **API:** https://services.arcgis.com/l0M0OC6J9QAHCiGx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Whiteside County IL GIS

`government.usgis_whiteside_coun_services.list` · `GET /services` · passed 3/3 live tests, ~203 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_whiteside_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### IncentiveZones (Whiteside County IL GIS)

`government.usgis_whiteside_coun_top1.get` · `GET /services/IncentiveZones/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

Areas where cash or "near-cash" incentives are provided to attract or retain businesses; or to increase property value in the area.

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
  "action": "government.usgis_whiteside_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tax Parcels - Whiteside County (Whiteside County IL GIS)

`government.usgis_whiteside_coun_top2.get` · `GET /services/Tax_Parcels_Ver_2_Parcels_Only/FeatureServer/0/query` · passed 3/3 live tests, ~250 ms

Detailed parcel-level tax and property data for Whiteside County, Illinois, supporting tax assessment and land management.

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
  "action": "government.usgis_whiteside_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Site Address Points - Whiteside County (Whiteside County IL GIS)

`government.usgis_whiteside_coun_top3.get` · `GET /services/Addresses_Only/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Detailed site address point data layer for Whiteside County, Illinois, supporting emergency services, municipal planning, and logistics.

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
  "action": "government.usgis_whiteside_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Whiteside County IL GIS

`government.usgis_whiteside_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~218 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"IncentiveZones"` |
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
  "action": "government.usgis_whiteside_coun_rows.get",
  "inputs": {
    "service": "IncentiveZones",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

