# Jefferson County Information Technology Services - GIS Division

Public records and map data published by Jefferson County Information Technology Services - GIS Division in the United States: Jefferson County Parcels, Fire Stations, FEMA FIRM Panels.

- **Category:** government
- **Website:** https://jccgis.jccal.org/server/rest/services
- **API:** https://jccgis.jccal.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jefferson County Information Technolo…

`government.usgis_jccgis_jccal_services.list` · `GET /services` · passed 3/3 live tests, ~104 ms

List the map data services published by Jefferson County Information Technology Services - GIS Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_jccgis_jccal_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Jefferson County Parcels (Jefferson County Information Technology Services - …

`government.usgis_jccgis_jccal_top1.get` · `GET /services/Basemap/Parcels/MapServer/0/query` · passed 3/3 live tests, ~80 ms

Jefferson County parcel data as a hosted map service.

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
  "action": "government.usgis_jccgis_jccal_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Stations (Jefferson County Information Technology Services - GIS Division)

`government.usgis_jccgis_jccal_top2.get` · `GET /services/Basemap/Public_Safety/MapServer/0/query` · passed 3/3 live tests, ~1792 ms

Shows location of fire departments in Jefferson County. Includes basic information about the station.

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
  "action": "government.usgis_jccgis_jccal_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA FIRM Panels (Jefferson County Information Technology Services - GIS Divi…

`government.usgis_jccgis_jccal_top3.get` · `GET /services/Basemap/FEMA_2021/MapServer/0/query` · passed 3/3 live tests, ~1574 ms

Jefferson County, Alabama FEMA FIRM Panels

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
  "action": "government.usgis_jccgis_jccal_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://jccgis.jccal.org.

