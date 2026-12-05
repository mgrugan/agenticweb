# City of Gaithersburg Planning and Code Administration

Public records and map data published by City of Gaithersburg Planning and Code Administration in the United States: Fullerton1 Layers, Gaithersburg City Zoning, Gaithersburg Parcels.

- **Category:** government
- **Website:** https://services8.arcgis.com/cbDaIA5xFnHBUlC1/arcgis/rest/services
- **API:** https://services8.arcgis.com/cbDaIA5xFnHBUlC1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Gaithersburg Planning and Cod…

`government.usgis_city_of_gaithe_services.list` · `GET /services` · passed 3/3 live tests, ~2005 ms

List the map data services published by City of Gaithersburg Planning and Code Administration

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_gaithe_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fullerton1 Layers (City of Gaithersburg Planning and Code Administration)

`government.usgis_city_of_gaithe_top1.get` · `GET /services/Urban_Robin_Fullerton1_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~729 ms

Fullerton1 Layers, published by City of Gaithersburg Planning and Code Administration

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
  "action": "government.usgis_city_of_gaithe_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gaithersburg City Zoning (City of Gaithersburg Planning and Code Administration)

`government.usgis_city_of_gaithe_top2.get` · `GET /services/Gaithersburg_City_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~187 ms

Boundaries of legal land use zone areas (zoning) within the City of Gaithersburg, based on Chapter 24 of the City Code. Effective as of January 3, 2019.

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
  "action": "government.usgis_city_of_gaithe_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gaithersburg Parcels (City of Gaithersburg Planning and Code Administration)

`government.usgis_city_of_gaithe_top3.get` · `GET /services/Gaithersburg_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

To ensure that all SDAT records are included in the feature class, exactly one polygon represents exactly one SDAT tax account, which results in "stacked"...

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
  "action": "government.usgis_city_of_gaithe_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Gaithersburg Planning and C…

`government.usgis_city_of_gaithe_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~93 ms

Get rows from any data layer published by City of Gaithersburg Planning and Code Administration

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Urban_Robin_Fullerton1_Layers"` |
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
  "action": "government.usgis_city_of_gaithe_rows.get",
  "inputs": {
    "service": "Urban_Robin_Fullerton1_Layers",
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

