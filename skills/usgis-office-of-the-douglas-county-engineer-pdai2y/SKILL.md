# Office of the Douglas County Engineer

Public records and map data published by Office of the Douglas County Engineer in the United States: Political Subdivisions, Douglas County Boundary, DCEng RoadClosures public.

- **Category:** government
- **Website:** https://services.arcgis.com/pDAi2YK0L0QxVJHj/arcgis/rest/services
- **API:** https://services.arcgis.com/pDAi2YK0L0QxVJHj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Office of the Douglas County Engineer

`government.usgis_office_of_the_services.list` · `GET /services` · passed 3/3 live tests, ~544 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_office_of_the_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Political Subdivisions (Office of the Douglas County Engineer)

`government.usgis_office_of_the_top1.get` · `GET /services/Political_Subdivisions/FeatureServer/0/query` · passed 3/3 live tests, ~191 ms

Map service that include various political subdivision layers, like MUD Board, City Council District, Nebraska Legislature, etc. The service is used in the Political Subdivision look on DC Election Commission website. Updated 8/2/2022 to reflect changes to MUD Board.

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
  "action": "government.usgis_office_of_the_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Douglas County Boundary (Office of the Douglas County Engineer)

`government.usgis_office_of_the_top2.get` · `GET /services/Douglas_County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

Boundary of Douglas County, NE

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
  "action": "government.usgis_office_of_the_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DCEng RoadClosures public (Office of the Douglas County Engineer)

`government.usgis_office_of_the_top3.get` · `GET /services/RoadClosures_public_72f0f81c556f4ad2a0b4ae9ff09c996d/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

A public feature layer view used to share current, planned, and past road blocks, closures, and detour routes in Douglas County, Nebraska. This data is maintained by the Office of the Douglas County Engineer.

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
  "action": "government.usgis_office_of_the_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Office of the Douglas County Engineer

`government.usgis_office_of_the_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~99 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Political_Subdivisions"` |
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
  "action": "government.usgis_office_of_the_rows.get",
  "inputs": {
    "service": "Political_Subdivisions",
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

