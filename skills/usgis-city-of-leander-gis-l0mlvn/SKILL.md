# City of Leander GIS

Public records and map data published by City of Leander GIS in the United States: EnerGov Application Layers, Leander City Limits, Water System.

- **Category:** government
- **Website:** https://services1.arcgis.com/L0MLvN0Ay0iEjnCT/arcgis/rest/services
- **API:** https://services1.arcgis.com/L0MLvN0Ay0iEjnCT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Leander GIS

`government.usgis_city_of_leande_services.list` · `GET /services` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_leande_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EnerGov Application Layers (City of Leander GIS)

`government.usgis_city_of_leande_top1.get` · `GET /services/EnerGov_Application_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

Layers used for the EnerGov application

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
  "action": "government.usgis_city_of_leande_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Leander City Limits (City of Leander GIS)

`government.usgis_city_of_leande_top2.get` · `GET /services/Leander_City_Limits/FeatureServer/2001/query` · passed 3/3 live tests, ~235 ms

Leander City Limits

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
  "action": "government.usgis_city_of_leande_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water System (City of Leander GIS)

`government.usgis_city_of_leande_top3.get` · `GET /services/Water/FeatureServer/5004/query` · passed 3/3 live tests, ~106 ms

City of Leander Water System hosted feature service layer.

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
  "action": "government.usgis_city_of_leande_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Leander GIS

`government.usgis_city_of_leande_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EnerGov_Application_Layers"` |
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
  "action": "government.usgis_city_of_leande_rows.get",
  "inputs": {
    "service": "EnerGov_Application_Layers",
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

