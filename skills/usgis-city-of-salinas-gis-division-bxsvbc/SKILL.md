# City of Salinas GIS Division

Public records and map data published by City of Salinas GIS Division in the United States: California Cities, Salinas Homeless Encampments, MHRT WY23.

- **Category:** government
- **Website:** https://services6.arcgis.com/bxsVBCAOuftUsVxD/arcgis/rest/services
- **API:** https://services6.arcgis.com/bxsVBCAOuftUsVxD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Salinas GIS Division

`government.usgis_city_of_salina_services.list` · `GET /services` · passed 3/3 live tests, ~384 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_salina_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### California Cities (City of Salinas GIS Division)

`government.usgis_city_of_salina_top1.get` · `GET /services/California_Cities/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Primary useage for CAL FIRE is for identifying incorporated areas, which are not eligible for State Responsibility Area (SRA) designation. City data is...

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
  "action": "government.usgis_city_of_salina_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MHRT WY23 (City of Salinas GIS Division)

`government.usgis_city_of_salina_top3.get` · `GET /services/MHRT_WY23/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Represents site locations that the City staff respond to for homeless encampments.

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
  "action": "government.usgis_city_of_salina_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Salinas GIS Division

`government.usgis_city_of_salina_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"California_Cities"` |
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
  "action": "government.usgis_city_of_salina_rows.get",
  "inputs": {
    "service": "California_Cities",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/Merged_Areas_of_Concern_WY21/FeatureServer/0/query`: failed live test: site returned an error

