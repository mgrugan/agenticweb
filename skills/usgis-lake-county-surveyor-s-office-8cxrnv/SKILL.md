# Lake County Surveyor's Office

Public records and map data published by Lake County Surveyor's Office in the United States: Lake County Address Points, Selectable Features, GIS Site Parcels.

- **Category:** government
- **Website:** https://services5.arcgis.com/8CXRnvSfSpwdf0R6/arcgis/rest/services
- **API:** https://services5.arcgis.com/8CXRnvSfSpwdf0R6/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lake County Surveyor's Office

`government.usgis_lake_county_su_services.list` · `GET /services` · passed 3/3 live tests, ~1014 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lake_county_su_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lake County Address Points (Lake County Surveyor's Office)

`government.usgis_lake_county_su_top1.get` · `GET /services/Lake_County_Address_Points/FeatureServer/0/query` · passed 3/3 live tests, ~57 ms

Layer showing address points within Lake County, Indiana.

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
  "action": "government.usgis_lake_county_su_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Selectable Features (Lake County Surveyor's Office)

`government.usgis_lake_county_su_top2.get` · `GET /services/Selectable_Features/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

This MXD was created for the selectable features on the Lake County parcel viewer site.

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
  "action": "government.usgis_lake_county_su_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GIS Site Parcels (Lake County Surveyor's Office)

`government.usgis_lake_county_su_top3.get` · `GET /services/GIS_Site_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Lake County parcel data to be used with parcel viewer site.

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
  "action": "government.usgis_lake_county_su_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lake County Surveyor's Office

`government.usgis_lake_county_su_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Lake_County_Address_Points"` |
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
  "action": "government.usgis_lake_county_su_rows.get",
  "inputs": {
    "service": "Lake_County_Address_Points",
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

