# Jackson County Georgia GIS Department

Public records and map data published by Jackson County Georgia GIS Department in the United States: jackson baselayers, ElectionsBaselayers, Georgia Militia Districts Jackson County Georgia.

- **Category:** government
- **Website:** https://services8.arcgis.com/bcbi4lYRFOsss0F5/arcgis/rest/services
- **API:** https://services8.arcgis.com/bcbi4lYRFOsss0F5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jackson County Georgia GIS Department

`government.usgis_jackson_county_services.list` · `GET /services` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_jackson_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Jackson baselayers (Jackson County Georgia GIS Department)

`government.usgis_jackson_county_top1.get` · `GET /services/jackson_baselayers/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Jackson County Georgia GIS Base Layers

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
  "action": "government.usgis_jackson_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ElectionsBaselayers (Jackson County Georgia GIS Department)

`government.usgis_jackson_county_top2.get` · `GET /services/ElectionsBaselayer/FeatureServer/7/query` · passed 3/3 live tests, ~612 ms

The political baselayers for Jackson County Georgia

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
  "action": "government.usgis_jackson_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Georgia Militia Districts Jackson County Georgia (Jackson County Georgia GIS …

`government.usgis_jackson_county_top3.get` · `GET /services/Georgia_Militia_Districts_Jackson_County_Georgia/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

This is a historical layer or the Georgia Militia Districts in Jackson County Georgia. These districts are often used on deeds in place of land lots.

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
  "action": "government.usgis_jackson_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Jackson County Georgia GIS Department

`government.usgis_jackson_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"jackson_baselayers"` |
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
  "action": "government.usgis_jackson_county_rows.get",
  "inputs": {
    "service": "jackson_baselayers",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

