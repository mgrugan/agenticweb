# City of Grand Junction GIS

Public records and map data published by City of Grand Junction GIS in the United States: No Shooting Zone, Parking Lots, Watershed Boundaries.

- **Category:** government
- **Website:** https://external25-gis.gjcity.org/arcgis/rest/services
- **API:** https://external25-gis.gjcity.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Grand Junction GIS

`government.usgis_external25_gis_services.list` · `GET /services` · passed 3/3 live tests, ~456 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_external25_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### No Shooting Zone (City of Grand Junction GIS)

`government.usgis_external25_gis_top1.get` · `GET /services/Hub/PublicSafety_Hub/MapServer/4/query` · passed 3/3 live tests, ~77 ms

No Shooting Zone, published by City of Grand Junction GIS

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
  "action": "government.usgis_external25_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Watershed Boundaries (City of Grand Junction GIS)

`government.usgis_external25_gis_top3.get` · `GET /services/Hub/Utilities_Hub/MapServer/21/query` · passed 3/3 live tests, ~100 ms

Watershed Boundaries, published by City of Grand Junction GIS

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
  "action": "government.usgis_external25_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://external25-gis.gjcity.org.

## Not used

- `/services/Hub/Transportation_Hub/MapServer/1/query`: failed live test: site returned an error

