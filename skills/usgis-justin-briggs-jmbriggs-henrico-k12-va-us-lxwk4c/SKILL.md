# Justin Briggs jmbriggs@henrico.k12.va.us

Public records and map data published by Justin Briggs jmbriggs@henrico.k12.va.us in the United States: SchoolCensusTracts202122, Schools Zones and School Locations.

- **Category:** government
- **Website:** https://services.arcgis.com/LxWK4CxNTBBlLshT/arcgis/rest/services
- **API:** https://services.arcgis.com/LxWK4CxNTBBlLshT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Justin Briggs jmbriggs@henrico.k12.va.us

`government.usgis_justin_briggs_services.list` · `GET /services` · passed 3/3 live tests, ~478 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_justin_briggs_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SchoolCensusTracts202122 (Justin Briggs jmbriggs@henrico.k12.va.us)

`government.usgis_justin_briggs_top1.get` · `GET /services/SchoolCensusTracts202122/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

Updated Census Tracts for the 2021-2022 school year.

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
  "action": "government.usgis_justin_briggs_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Schools Zones and School Locations (Justin Briggs jmbriggs@henrico.k12.va.us)

`government.usgis_justin_briggs_top2.get` · `GET /services/Schools_zones/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Henrico County School Zones and locations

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
  "action": "government.usgis_justin_briggs_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Justin Briggs jmbriggs@henrico.k12.…

`government.usgis_justin_briggs_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~18 ms

Get rows from any data layer published by Justin Briggs jmbriggs@henrico.k12.va.us

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SchoolCensusTracts202122"` |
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
  "action": "government.usgis_justin_briggs_rows.get",
  "inputs": {
    "service": "SchoolCensusTracts202122",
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

