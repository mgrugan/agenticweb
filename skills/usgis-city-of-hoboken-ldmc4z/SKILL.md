# City of Hoboken

Public records and map data published by City of Hoboken in the United States: 20200817 Hoboken Zoning Project, 20200904 Adv Hu FloodZones Boundary Intersect, 20200817 HD Merge Project.

- **Category:** government
- **Website:** https://services8.arcgis.com/LDmC4ZVHdfKcEzxl/arcgis/rest/services
- **API:** https://services8.arcgis.com/LDmC4ZVHdfKcEzxl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Hoboken

`government.usgis_city_of_hoboke_services.list` · `GET /services` · passed 3/3 live tests, ~1014 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_hoboke_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 20200817 Hoboken Zoning Project (City of Hoboken)

`government.usgis_city_of_hoboke_top1.get` · `GET /services/20200817_Hoboken_Zoning_Project/FeatureServer/6/query` · passed 3/3 live tests, ~89 ms

zoning and redev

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
  "action": "government.usgis_city_of_hoboke_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 20200904 Adv Hu FloodZones Boundary Intersect (City of Hoboken)

`government.usgis_city_of_hoboke_top2.get` · `GET /services/20200904_Adv_Hu_FloodZones_Boundary_Intersect/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

flood zone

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
  "action": "government.usgis_city_of_hoboke_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 20200817 HD Merge Project (City of Hoboken)

`government.usgis_city_of_hoboke_top3.get` · `GET /services/20200817_HD_Merge_Project/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Historic district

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
  "action": "government.usgis_city_of_hoboke_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Hoboken

`government.usgis_city_of_hoboke_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"20200817_Hoboken_Zoning_Project"` |
| `layer` | yes | integer | `6` |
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
  "action": "government.usgis_city_of_hoboke_rows.get",
  "inputs": {
    "service": "20200817_Hoboken_Zoning_Project",
    "layer": 6,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

