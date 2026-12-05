# mapdata.tucsonaz.gov

Public records and map data published by mapdata.tucsonaz.gov in the United States: Fire Stations, Code Cases - Last 60 Days.

- **Category:** government
- **Website:** https://mapdata.tucsonaz.gov/arcgis/rest/services
- **API:** https://mapdata.tucsonaz.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by mapdata.tucsonaz.gov

`government.usgis_mapdata_tucson_services.list` · `GET /services` · passed 3/3 live tests, ~89 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapdata_tucson_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fire Stations (mapdata.tucsonaz.gov)

`government.usgis_mapdata_tucson_top1.get` · `GET /services/IT/ZoomTucson/MapServer/50/query` · passed 3/3 live tests, ~199 ms

Fire Stations, published by mapdata.tucsonaz.gov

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
  "action": "government.usgis_mapdata_tucson_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Code Cases - Last 60 Days (mapdata.tucsonaz.gov)

`government.usgis_mapdata_tucson_top2.get` · `GET /services/PublicMaps/PermitsCode/MapServer/9/query` · passed 3/3 live tests, ~119 ms

City of Tucson Code Enforcement Cases - Last 60 Days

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
  "action": "government.usgis_mapdata_tucson_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mapdata.tucsonaz.gov.

