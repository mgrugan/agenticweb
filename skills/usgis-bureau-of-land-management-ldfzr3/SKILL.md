# Bureau of Land Management

Public records and map data published by Bureau of Land Management in the United States: Audubon Chapter Boundaries Public View, Audubon Assets Public View, Audubon Chapter Points Public View.

- **Category:** government
- **Website:** https://services1.arcgis.com/lDFzr3JyGEn5Eymu/arcgis/rest/services
- **API:** https://services1.arcgis.com/lDFzr3JyGEn5Eymu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bureau of Land Management

`government.usgis_bureau_of_land_services.list` · `GET /services` · passed 3/3 live tests, ~4548 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bureau_of_land_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Audubon Chapter Boundaries Public View (Bureau of Land Management)

`government.usgis_bureau_of_land_top1.get` · `GET /services/Audubon_Chapter_Boundaries_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

National Audubon Society Chapter Boundaries are formed using selected U.S. Zip Codes and maintained by Audubon Enterprise GIS department.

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
  "action": "government.usgis_bureau_of_land_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bureau of Land Management

`government.usgis_bureau_of_land_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~98 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Audubon_Chapter_Boundaries_Public_View"` |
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
  "action": "government.usgis_bureau_of_land_rows.get",
  "inputs": {
    "service": "Audubon_Chapter_Boundaries_Public_View",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Audubon_Assets_Public_View/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Audubon_Chapter_Points_Public_Vie/FeatureServer/0/query`: failed live test: site returned an error

