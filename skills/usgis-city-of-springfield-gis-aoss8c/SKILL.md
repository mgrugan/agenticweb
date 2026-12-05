# City of Springfield GIS

Public records and map data published by City of Springfield GIS in the United States: ARPA100200, City Limits, City Council Zones.

- **Category:** government
- **Website:** https://services1.arcgis.com/aOss8CrQf3pARS5q/arcgis/rest/services
- **API:** https://services1.arcgis.com/aOss8CrQf3pARS5q/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Springfield GIS

`government.usgis_city_of_spring_services.list` · `GET /services` · passed 3/3 live tests, ~233 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_spring_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ARPA100200 (City of Springfield GIS)

`government.usgis_city_of_spring_top1.get` · `GET /services/ARPA100200/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Greene County parcels 100-200 acres and 200 acres and above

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
  "action": "government.usgis_city_of_spring_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits (City of Springfield GIS)

`government.usgis_city_of_spring_top2.get` · `GET /services/City_Limits/FeatureServer/2/query` · passed 3/3 live tests, ~85 ms

City Limits, published by City of Springfield GIS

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
  "action": "government.usgis_city_of_spring_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Council Zones (City of Springfield GIS)

`government.usgis_city_of_spring_top3.get` · `GET /services/City_Council_Zones/FeatureServer/3/query` · passed 3/3 live tests, ~99 ms

City Council Zones of Springfield, Missouri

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
  "action": "government.usgis_city_of_spring_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Springfield GIS

`government.usgis_city_of_spring_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~99 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ARPA100200"` |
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
  "action": "government.usgis_city_of_spring_rows.get",
  "inputs": {
    "service": "ARPA100200",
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

