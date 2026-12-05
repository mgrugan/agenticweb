# San Miguel County Colorado GIS Department

Public records and map data published by San Miguel County Colorado GIS Department in the United States: Districts and Boundaries, Common Places, Parcel Labels Hosted.

- **Category:** government
- **Website:** https://services.arcgis.com/aXqye4IXyXsdIpPb/arcgis/rest/services
- **API:** https://services.arcgis.com/aXqye4IXyXsdIpPb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by San Miguel County Colorado GIS Depart…

`government.usgis_san_miguel_cou_services.list` · `GET /services` · passed 3/3 live tests, ~393 ms

List the map data services published by San Miguel County Colorado GIS Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_san_miguel_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Districts and Boundaries (San Miguel County Colorado GIS Department)

`government.usgis_san_miguel_cou_top1.get` · `GET /services/Districts_and_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Group of boundary and district layers in San Miguel County Colorado. Includes town boundaries, school, fire, hospital, library, cemetery, transit, water conservancy, soil conservation, water commission, voting precincts, recreation and commissioner districts.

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
  "action": "government.usgis_san_miguel_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Common Places (San Miguel County Colorado GIS Department)

`government.usgis_san_miguel_cou_top2.get` · `GET /services/Common_Places/FeatureServer/0/query` · passed 3/3 live tests, ~148 ms

San Miguel County, Colorado natural and cultural features, hosted.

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
  "action": "government.usgis_san_miguel_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcel Labels Hosted (San Miguel County Colorado GIS Department)

`government.usgis_san_miguel_cou_top3.get` · `GET /services/Parcel_Labels_Hosted/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

San Miguel County Colorado tax parcel labels.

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
  "action": "government.usgis_san_miguel_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by San Miguel County Colorado GIS Depa…

`government.usgis_san_miguel_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by San Miguel County Colorado GIS Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Districts_and_Boundaries"` |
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
  "action": "government.usgis_san_miguel_cou_rows.get",
  "inputs": {
    "service": "Districts_and_Boundaries",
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

