# Pierce County

Public records and map data published by Pierce County in the United States: Pierce County Boundary polygon, Hydro Puget Sound generalized, Libraries.

- **Category:** government
- **Website:** https://services2.arcgis.com/1UvBaQ5y1ubjUPmd/arcgis/rest/services
- **API:** https://services2.arcgis.com/1UvBaQ5y1ubjUPmd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pierce County

`government.usgis_pierce_county_services.list` · `GET /services` · passed 3/3 live tests, ~1202 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pierce_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pierce County Boundary polygon (Pierce County)

`government.usgis_pierce_county_top1.get` · `GET /services/Pierce_County_Boundary_polygon/FeatureServer/0/query` · passed 3/3 live tests, ~65 ms

Pierce County boundary based on geographic features mentioned in the legal description and tax parcels.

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
  "action": "government.usgis_pierce_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hydro Puget Sound generalized (Pierce County)

`government.usgis_pierce_county_top2.get` · `GET /services/Hydro_Puget_Sound_generalized/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

The Puget Sound Shoreline generalized was created from the Puget Sound Shoreline and generalizing.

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
  "action": "government.usgis_pierce_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Libraries (Pierce County)

`government.usgis_pierce_county_top3.get` · `GET /services/Libraries/FeatureServer/0/query` · passed 3/3 live tests, ~61 ms

Libraries and building in Pierce County for the Pierce County and Tacoma Library systems. Please read metadata for additional information (https://matterhorn.co.pierce.wa.us/GISmetadata/pdbis_libraries.html). Any data download constitutes acceptance of the Terms of Use (https://matterhorn.co.pierce.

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
  "action": "government.usgis_pierce_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pierce County

`government.usgis_pierce_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Pierce_County_Boundary_polygon"` |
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
  "action": "government.usgis_pierce_county_rows.get",
  "inputs": {
    "service": "Pierce_County_Boundary_polygon",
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

