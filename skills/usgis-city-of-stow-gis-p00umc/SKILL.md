# City of Stow GIS

Public records and map data published by City of Stow GIS in the United States: City of Stow Ohio Zoning Districts, CommunityOverview StowPlanning 2025 WFL1, Project Tracker (viewer).

- **Category:** government
- **Website:** https://services8.arcgis.com/p00UmCdDVF6x4zOV/arcgis/rest/services
- **API:** https://services8.arcgis.com/p00UmCdDVF6x4zOV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Stow GIS

`government.usgis_city_of_stow_g_services.list` · `GET /services` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_stow_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Stow Ohio Zoning Districts (City of Stow GIS)

`government.usgis_city_of_stow_g_top1.get` · `GET /services/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

City of Stow Ohio Zoning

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
  "action": "government.usgis_city_of_stow_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CommunityOverview StowPlanning 2025 WFL1 (City of Stow GIS)

`government.usgis_city_of_stow_g_top2.get` · `GET /services/CommunityOverview_StowPlanning_2025_WFL1/FeatureServer/8/query` · passed 3/3 live tests, ~83 ms

City of Stow, Ohio community overview is a web map for exploring the city wards, precincts, zoning, Summit County Parcels, high resolution imagery. You can also locate you local, state, and federal elected official and their contact information. Additionally click on the data compendium to review de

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
  "action": "government.usgis_city_of_stow_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Project Tracker (viewer) (City of Stow GIS)

`government.usgis_city_of_stow_g_top3.get` · `GET /services/Project_Tracker_view/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Use this map to provide project updates to internal and external stakeholders so they can stay up-to-date on long-term projects within the City of Stow, Ohio.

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
  "action": "government.usgis_city_of_stow_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Stow GIS

`government.usgis_city_of_stow_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning"` |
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
  "action": "government.usgis_city_of_stow_g_rows.get",
  "inputs": {
    "service": "Zoning",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

