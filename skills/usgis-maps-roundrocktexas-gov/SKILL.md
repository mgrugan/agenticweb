# City of Round Rock GIS/IT Department

Public records and map data published by City of Round Rock GIS/IT Department in the United States: Streets, Roadway Impact Fee (RIF) - Service Areas, Future Land Use 2030.

- **Category:** government
- **Website:** https://maps.roundrocktexas.gov/arcgis/rest/services
- **API:** https://maps.roundrocktexas.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Round Rock GIS/IT Department

`government.usgis_maps_roundrock_services.list` · `GET /services` · passed 3/3 live tests, ~93 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_roundrock_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Streets (City of Round Rock GIS/IT Department)

`government.usgis_maps_roundrock_top1.get` · `GET /services/Base/Streets/MapServer/0/query` · passed 3/3 live tests, ~1244 ms

This layer contains the data for the Streets in the City of Round Rock and surrounding municipalities.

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
  "action": "government.usgis_maps_roundrock_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roadway Impact Fee (RIF) - Service Areas (City of Round Rock GIS/IT Department)

`government.usgis_maps_roundrock_top2.get` · `GET /services/Transportation/TRANSPORTATION__MULTI/MapServer/0/query` · passed 3/3 live tests, ~670 ms

This layer contains the Roadway Impact Fee Service Areas in the City of Round Rock.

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
  "action": "government.usgis_maps_roundrock_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Future Land Use 2030 (City of Round Rock GIS/IT Department)

`government.usgis_maps_roundrock_top3.get` · `GET /services/Planning/Planning_Multi/MapServer/0/query` · passed 3/3 live tests, ~101 ms

This layer contains the Future Land Use data for the year 2030 for the City of Round Rock.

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
  "action": "government.usgis_maps_roundrock_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.roundrocktexas.gov.

