# gisweb4.co.wayne.in.us

Public records and map data published by gisweb4.co.wayne.in.us in the United States: Road Projects Layer, BZA and PC Cases in Richmond, Street names.

- **Category:** government
- **Website:** https://gisweb4.co.wayne.in.us/arcgis/rest/services
- **API:** https://gisweb4.co.wayne.in.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisweb4.co.wayne.in.us

`government.usgis_gisweb4_wayne_services.list` · `GET /services` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisweb4_wayne_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Road Projects Layer (gisweb4.co.wayne.in.us)

`government.usgis_gisweb4_wayne_top1.get` · `GET /services/Hosted/Road_Projects_Update/FeatureServer/1/query` · passed 3/3 live tests, ~108 ms

Layer of Road Projects and Maintenance used to build the Richmond Road Projects Experience Builder widget on City of Richmond website. https://city-of-richmond-maps-wcrgis.hub.arcgis.com/apps/richmond-road-projects-1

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
  "action": "government.usgis_gisweb4_wayne_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BZA and PC Cases in Richmond (gisweb4.co.wayne.in.us)

`government.usgis_gisweb4_wayne_top2.get` · `GET /services/BZA_and_PC_Cases_in_Richmond/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

This layer stores the Subject Properties of Richmond Board of Zoning Appeal and Planning Commission Cases and the notified properties of such. It is used as the basis for the Richmond Zoning Variances Dashboard.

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
  "action": "government.usgis_gisweb4_wayne_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Street names (gisweb4.co.wayne.in.us)

`government.usgis_gisweb4_wayne_top3.get` · `GET /services/Street_Centerline_Labels/FeatureServer/0/query` · passed 3/3 live tests, ~596 ms

This is the Street Centerlines layer for Richmond, set to be transparent except with dynamic labeling.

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
  "action": "government.usgis_gisweb4_wayne_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gisweb4.co.wayne.in.us

`government.usgis_gisweb4_wayne_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BZA_and_PC_Cases_in_Richmond"` |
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
  "action": "government.usgis_gisweb4_wayne_rows.get",
  "inputs": {
    "service": "BZA_and_PC_Cases_in_Richmond",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisweb4.co.wayne.in.us.

