# Delaware Soil & Water Conservation District

Public records and map data published by Delaware Soil & Water Conservation District in the United States: Parcel, Street Centerline, Jurisdiction.

- **Category:** government
- **Website:** https://services2.arcgis.com/ziXVKVy3BiopMCCU/arcgis/rest/services
- **API:** https://services2.arcgis.com/ziXVKVy3BiopMCCU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Delaware Soil & Water Conservation Di…

`government.usgis_delaware_soil_services.list` · `GET /services` · passed 3/3 live tests, ~2518 ms

List the map data services published by Delaware Soil & Water Conservation District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_delaware_soil_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel (Delaware Soil & Water Conservation District)

`government.usgis_delaware_soil_top1.get` · `GET /services/Parcel/FeatureServer/0/query` · passed 3/3 live tests, ~57 ms

This dataset consists of polygons that represent all cadastral parcel lines within Delaware County, Ohio. The cadastral geometries are maintained by the Delaware County Auditor's GIS Office. All changes to this dataset are represented by recorded documents stored within the Delaware County Recorder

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
  "action": "government.usgis_delaware_soil_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Jurisdiction (Delaware Soil & Water Conservation District)

`government.usgis_delaware_soil_top3.get` · `GET /services/twpmun/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

Jurisdictions within Delaware County, Ohio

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
  "action": "government.usgis_delaware_soil_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Delaware Soil & Water Conservation …

`government.usgis_delaware_soil_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by Delaware Soil & Water Conservation District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcel"` |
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
  "action": "government.usgis_delaware_soil_rows.get",
  "inputs": {
    "service": "Parcel",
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

## Not used

- `/services/Street_Centerline/FeatureServer/0/query`: failed live test: site returned an error

