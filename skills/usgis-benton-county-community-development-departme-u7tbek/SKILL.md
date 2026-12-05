# Benton County Community Development Department

Public records and map data published by Benton County Community Development Department in the United States: NaturalFeaturesInventoryService2022 DRAFT, County Boundary, Oregon Soil Wetland BC shp.

- **Category:** government
- **Website:** https://services5.arcgis.com/U7TbEknoCzTtNGz4/arcgis/rest/services
- **API:** https://services5.arcgis.com/U7TbEknoCzTtNGz4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Benton County Community Development D…

`government.usgis_benton_county_services.list` · `GET /services` · passed 3/3 live tests, ~300 ms

List the map data services published by Benton County Community Development Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_benton_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NaturalFeaturesInventoryService2022 DRAFT (Benton County Community Developmen…

`government.usgis_benton_county_top1.get` · `GET /services/NaturalFeaturesInventoryService2022_DRAFT/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Benton County Community Development Natural Features Inventory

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
  "action": "government.usgis_benton_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Benton County Community Development…

`government.usgis_benton_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by Benton County Community Development Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NaturalFeaturesInventoryService2022_DRAFT"` |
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
  "action": "government.usgis_benton_county_rows.get",
  "inputs": {
    "service": "NaturalFeaturesInventoryService2022_DRAFT",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/County_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Oregon_Soil_Wetland_BC_shp/FeatureServer/0/query`: failed live test: site returned an error

