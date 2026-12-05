# City of Roseville

Public records and map data published by City of Roseville in the United States: Wastewater Private Point, Parcel Polygon, Neighborhood Association.

- **Category:** government
- **Website:** https://ags.roseville.ca.us/arcgis/rest/services
- **API:** https://ags.roseville.ca.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Roseville

`government.usgis_ags_roseville_services.list` · `GET /services` · passed 3/3 live tests, ~98 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ags_roseville_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Polygon (City of Roseville)

`government.usgis_ags_roseville_top2.get` · `GET /services/PublicServices/ParcelPublishing/MapServer/0/query` · passed 3/3 live tests, ~90 ms

Parcel boundaries.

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
  "action": "government.usgis_ags_roseville_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Neighborhood Association (City of Roseville)

`government.usgis_ags_roseville_top3.get` · `GET /services/PublicServices/PropertyInformationToolLayers/MapServer/0/query` · passed 3/3 live tests, ~101 ms

Neighborhood Association boundaries.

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
  "action": "government.usgis_ags_roseville_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://ags.roseville.ca.us.

## Not used

- `/services/PublicServices/Wastewater/MapServer/1/query`: failed live test: site returned an error

