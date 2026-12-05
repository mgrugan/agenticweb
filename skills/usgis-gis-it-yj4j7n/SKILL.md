# GIS/IT

Public records and map data published by GIS/IT in the United States: BrowardCountyRedCrossShelters, City Boundary.

- **Category:** government
- **Website:** https://services1.arcgis.com/yJ4j7ns7W6juha0m/arcgis/rest/services
- **API:** https://services1.arcgis.com/yJ4j7ns7W6juha0m/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by GIS/IT

`government.usgis_gis_it_yj4j7n_services.list` · `GET /services` · passed 3/3 live tests, ~175 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_it_yj4j7n_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BrowardCountyRedCrossShelters (GIS/IT)

`government.usgis_gis_it_yj4j7n_top1.get` · `GET /services/BrowardCountyRedCrossShelters/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Broward County Red Cross Shelters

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
  "action": "government.usgis_gis_it_yj4j7n_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Boundary (GIS/IT)

`government.usgis_gis_it_yj4j7n_top2.get` · `GET /services/City_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Wastewater System Map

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
  "action": "government.usgis_gis_it_yj4j7n_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by GIS/IT

`government.usgis_gis_it_yj4j7n_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BrowardCountyRedCrossShelters"` |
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
  "action": "government.usgis_gis_it_yj4j7n_rows.get",
  "inputs": {
    "service": "BrowardCountyRedCrossShelters",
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

