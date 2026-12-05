# City of Ocala Engineering & Water Resources Departments

Public records and map data published by City of Ocala Engineering & Water Resources Departments in the United States: Education, Roadway Assets, Water Assets.

- **Category:** government
- **Website:** https://gis.ocalafl.org/arcgis/rest/services
- **API:** https://gis.ocalafl.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Ocala Engineering & Water Res…

`government.usgis_gis_ocalafl_services.list` · `GET /services` · passed 3/3 live tests, ~704 ms

List the map data services published by City of Ocala Engineering & Water Resources Departments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_ocalafl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roadway Assets (City of Ocala Engineering & Water Resources Departments)

`government.usgis_gis_ocalafl_top2.get` · `GET /services/Public/Roadway_Assets/FeatureServer/0/query` · passed 3/3 live tests, ~501 ms

The City of Ocala's Transportation and Traffic asset data.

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
  "action": "government.usgis_gis_ocalafl_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Assets (City of Ocala Engineering & Water Resources Departments)

`government.usgis_gis_ocalafl_top3.get` · `GET /services/Public/Water_Assets/FeatureServer/0/query` · passed 3/3 live tests, ~748 ms

City of Ocala Water data layers for Public viewing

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
  "action": "government.usgis_gis_ocalafl_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.ocalafl.org.

## Not used

- `/services/Public/Education/FeatureServer/0/query`: failed live test: timeout

