# Cherokee County GIS and the City of Ball Ground GIS

Public records and map data published by Cherokee County GIS and the City of Ball Ground GIS in the United States: Historic District (View), Zoning and Permitting Notes View, Ball Ground Census Blocks Data.

- **Category:** government
- **Website:** https://services9.arcgis.com/CAVmSZdRT9pdZgEk/arcgis/rest/services
- **API:** https://services9.arcgis.com/CAVmSZdRT9pdZgEk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cherokee County GIS and the City of B…

`government.usgis_cherokee_count_services.list` · `GET /services` · passed 3/3 live tests, ~158 ms

List the map data services published by Cherokee County GIS and the City of Ball Ground GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cherokee_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Ball Ground Census Blocks Data (Cherokee County GIS and the City of Ball Grou…

`government.usgis_cherokee_count_top3.get` · `GET /services/Ball_Ground_Census_Blocks_Data/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

Ball Ground Census Blocks Data from the United States Census Department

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
  "action": "government.usgis_cherokee_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/Ball_Ground_Historic_District/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Zoning_and_Permitting_Notes_View/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

