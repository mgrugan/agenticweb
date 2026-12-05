# California Department of Fish and Wildlife

Public records and map data published by California Department of Fish and Wildlife in the United States: CDFW Regions, California County Boundaries - Basic Plus Multipart, CDFW Public Access Lands [ds3077].

- **Category:** government
- **Website:** https://services2.arcgis.com/Uq9r85Potqm3MfRV/arcgis/rest/services
- **API:** https://services2.arcgis.com/Uq9r85Potqm3MfRV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Department of Fish and Wil…

`government.usgis_california_dep_services.list` · `GET /services` · passed 3/3 live tests, ~13801 ms

List the map data services published by California Department of Fish and Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CDFW Regions (California Department of Fish and Wildlife)

`government.usgis_california_dep_top1.get` · `GET /services/CDFW_Regions_wm/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

This layer is intended to be used for general allocation of department responsibilities such as environmental review of proposed projects, streambed alteration agreements, threatened and endangered species consultations, law enforcement, and related activities. Jurisdictional assignments of project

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
  "action": "government.usgis_california_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California County Boundaries - Basic Plus Multipart (California Department of…

`government.usgis_california_dep_top2.get` · `GET /services/cnty_basicplus_multipart_wm/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

*Note: California Department of Fish and Wildlife (CDFW) dissolved the original "County Boundaries - Basic Plus" 19_1 single part dataset to create a multipart dataset instead so that there's only one record per county even if a county has multiple polygons. This feature class is used for cartogra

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
  "action": "government.usgis_california_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CDFW Public Access Lands [ds3077] (California Department of Fish and Wildlife)

`government.usgis_california_dep_top3.get` · `GET /services/biosds3077_fpu/FeatureServer/0/query` · passed 3/3 live tests, ~55 ms

This dataset is intended to provide information on the location of publicly accessible lands owned or operated by the California Department of Fish and Wildlife (CDFW) within the state. This dataset is not intended for navigational purposes. Please note that some lands may not be accessible due to t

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
  "action": "government.usgis_california_dep_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Department of Fish and W…

`government.usgis_california_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by California Department of Fish and Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CDFW_Regions_wm"` |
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
  "action": "government.usgis_california_dep_rows.get",
  "inputs": {
    "service": "CDFW_Regions_wm",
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

