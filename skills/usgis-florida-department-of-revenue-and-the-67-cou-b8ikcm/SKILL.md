# Florida Department of Revenue and the 67 - County Property Appraisers.

Public records and map data published by Florida Department of Revenue and the 67 - County Property Appraisers. in the United States: city boundaries, Suwannee County Railroads, Railroads.

- **Category:** government
- **Website:** https://services6.arcgis.com/B8iKcMs83hgqommE/arcgis/rest/services
- **API:** https://services6.arcgis.com/B8iKcMs83hgqommE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Department of Revenue and the…

`government.usgis_florida_depart_services.list` · `GET /services` · passed 3/3 live tests, ~111 ms

List the map data services published by Florida Department of Revenue and the 67 - County Property Appraisers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City boundaries (Florida Department of Revenue and the 67 - County Property A…

`government.usgis_florida_depart_top1.get` · `GET /services/city_boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

The data was created to serve as base information for use in GIS systems for a variety of planning and analytical purposes.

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
  "action": "government.usgis_florida_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Suwannee County Railroads (Florida Department of Revenue and the 67 - County …

`government.usgis_florida_depart_top2.get` · `GET /services/Suwannee_County_Railroads/FeatureServer/19/query` · passed 3/3 live tests, ~109 ms

With the most accurate geometry, the highest number of attributes, and the most complete detailed coverage, NAVTEQ data is the ideal resource for Fleet applications that offer route planning and optimization, and GIS geocoding and other applications that require superior accuracy, and location-enabl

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
  "action": "government.usgis_florida_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Railroads (Florida Department of Revenue and the 67 - County Property Apprais…

`government.usgis_florida_depart_top3.get` · `GET /services/Railroads/FeatureServer/6/query` · passed 3/3 live tests, ~178 ms

With the most accurate geometry, the highest number of attributes, and the most complete detailed coverage, NAVTEQ data is the ideal resource for Fleet applications that offer route planning and optimization, and GIS geocoding and other applications that require superior accuracy, and location-enabl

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
  "action": "government.usgis_florida_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Florida Department of Revenue and t…

`government.usgis_florida_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

Get rows from any data layer published by Florida Department of Revenue and the 67 - County Property Appraisers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"city_boundaries"` |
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
  "action": "government.usgis_florida_depart_rows.get",
  "inputs": {
    "service": "city_boundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

