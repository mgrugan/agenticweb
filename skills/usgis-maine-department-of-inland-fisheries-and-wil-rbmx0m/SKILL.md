# Maine Department of Inland Fisheries and Wildlife

Public records and map data published by Maine Department of Inland Fisheries and Wildlife in the United States: Maine Town and Townships Boundary Polygons Feature, Wildlife Management Area Access Points, Maine Expanded Archery Areas.

- **Category:** government
- **Website:** https://services1.arcgis.com/RbMX0mRVOFNTdLzd/arcgis/rest/services
- **API:** https://services1.arcgis.com/RbMX0mRVOFNTdLzd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maine Department of Inland Fisheries …

`government.usgis_maine_departme_services.list` · `GET /services` · passed 3/3 live tests, ~952 ms

List the map data services published by Maine Department of Inland Fisheries and Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maine_departme_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Maine Town and Townships Boundary Polygons Feature (Maine Department of Inlan…

`government.usgis_maine_departme_top1.get` · `GET /services/Maine_Town_and_Townships_Boundary_Polygons/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Organized Town and Unorganized Territory political boundary polygons for all municipalities and townships in the state of Maine at 1:24,000 scale. Data at this scale is suitable for detailed studies and local planning.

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
  "action": "government.usgis_maine_departme_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wildlife Management Area Access Points (Maine Department of Inland Fisheries …

`government.usgis_maine_departme_top2.get` · `GET /services/WMA_AccessPoints/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Wildlife Management Area access points are intersections between roads, or entrances, and Wildlife Management Area boundaries.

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
  "action": "government.usgis_maine_departme_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Maine Expanded Archery Areas (Maine Department of Inland Fisheries and Wildlife)

`government.usgis_maine_departme_top3.get` · `GET /services/MaineDIFW_ExpandedArcheryAreas/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Expanded archery areas are delineated areas of the State that are open to deer hunting during the expanded archery hunting season. Wildlife Management Districts 27 and 29 are not included in this map, please refer to written descriptions of these areas.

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
  "action": "government.usgis_maine_departme_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Maine Department of Inland Fisherie…

`government.usgis_maine_departme_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Maine Department of Inland Fisheries and Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Maine_Town_and_Townships_Boundary_Polygons"` |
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
  "action": "government.usgis_maine_departme_rows.get",
  "inputs": {
    "service": "Maine_Town_and_Townships_Boundary_Polygons",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

