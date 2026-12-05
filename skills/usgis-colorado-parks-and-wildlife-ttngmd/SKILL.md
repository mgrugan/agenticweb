# Colorado Parks and Wildlife

Public records and map data published by Colorado Parks and Wildlife in the United States: CPWAdminData, CPWHPHTerrestrialData, CPW All Species Activity Mapping Data Web Services.

- **Category:** government
- **Website:** https://services5.arcgis.com/ttNGmDvKQA7oeDQ3/arcgis/rest/services
- **API:** https://services5.arcgis.com/ttNGmDvKQA7oeDQ3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Colorado Parks and Wildlife

`government.usgis_colorado_parks_services.list` · `GET /services` · passed 3/3 live tests, ~444 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_colorado_parks_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CPWAdminData (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top1.get` · `GET /services/CPWAdminData/FeatureServer/28/query` · passed 3/3 live tests, ~74 ms

CPW Administrative Boundary AGOL hosted web service data to provide public access to CPW data including CPW Facilities, Roads, Trails, Gold Medal Waters, Property Ownership, Game Management Units, Walk In Access Program, and Organizational Boundaries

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
  "action": "government.usgis_colorado_parks_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CPWHPHTerrestrialData (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top2.get` · `GET /services/CPWHPHTerrestrialData/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

CPW High Priority Habitat (HPH) data. This data was compiled for the Colorado Energy & Carbon Management Commission in response to SB181. These layers may contain interim updates by CPW and may not represent features approved by the Commission.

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
  "action": "government.usgis_colorado_parks_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CPW All Species Activity Mapping Data Web Services (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top3.get` · `GET /services/CPWSpeciesData/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

This is part of the Species Activity Mapping (SAM), which provides information on wildlife distributions to public and private agencies and individuals, for environmental assessment, land management resource planning and general scientific reference.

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
  "action": "government.usgis_colorado_parks_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Colorado Parks and Wildlife

`government.usgis_colorado_parks_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CPWAdminData"` |
| `layer` | yes | integer | `28` |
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
  "action": "government.usgis_colorado_parks_rows.get",
  "inputs": {
    "service": "CPWAdminData",
    "layer": 28,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

