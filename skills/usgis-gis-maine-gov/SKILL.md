# Maine GeoLibrary

Public records and map data published by Maine GeoLibrary in the United States: MGS Maine Elevation Contours 2 Feet, Wind Expedited Area Layer, MaineDOT Public Roads.

- **Category:** government
- **Website:** https://gis.maine.gov/mapservices/rest/services
- **API:** https://gis.maine.gov/mapservices/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maine GeoLibrary

`government.usgis_gis_maine_services.list` · `GET /services` · passed 3/3 live tests, ~122 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_maine_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MGS Maine Elevation Contours 2 Feet (Maine GeoLibrary)

`government.usgis_gis_maine_top1.get` · `GET /services/Elevation/Maine_Elevation_Contours_2_Feet_19T/MapServer/0/query` · passed 3/3 live tests, ~8788 ms

Feature layer for 2 foot contour service provided by MEGIS.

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
  "action": "government.usgis_gis_maine_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wind Expedited Area Layer (Maine GeoLibrary)

`government.usgis_gis_maine_top2.get` · `GET /services/lupc/LUPC_Zoning_Data/MapServer/0/query` · passed 3/3 live tests, ~703 ms

Wind Expedited Area Layer, published by Maine GeoLibrary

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
  "action": "government.usgis_gis_maine_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MaineDOT Public Roads (Maine GeoLibrary)

`government.usgis_gis_maine_top3.get` · `GET /services/dot/MaineDOT_OpenData/MapServer/52/query` · passed 3/3 live tests, ~88 ms

MaineDOT Pubic Roads contains representation of public road centerlines in Maine. This data is updated continuously by MaineDOT.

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
  "action": "government.usgis_gis_maine_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.maine.gov.

