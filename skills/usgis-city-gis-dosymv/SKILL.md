# City GIS

Public records and map data published by City GIS in the United States: Korterra2, Layers, PSAP Checks.

- **Category:** government
- **Website:** https://services6.arcgis.com/Dosymvda4OueTcnj/arcgis/rest/services
- **API:** https://services6.arcgis.com/Dosymvda4OueTcnj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City GIS

`government.usgis_city_gis_dosym_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_gis_dosym_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Korterra2 (City GIS)

`government.usgis_city_gis_dosym_top1.get` · `GET /services/Korterra2/FeatureServer/0/query` · passed 3/3 live tests, ~770 ms

Korterra2, published by City GIS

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
  "action": "government.usgis_city_gis_dosym_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Layers (City GIS)

`government.usgis_city_gis_dosym_top2.get` · `GET /services/Layers/FeatureServer/0/query` · passed 3/3 live tests, ~854 ms

PSAP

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
  "action": "government.usgis_city_gis_dosym_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PSAP Checks (City GIS)

`government.usgis_city_gis_dosym_top3.get` · `GET /services/PSAP_Checks/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

PSAP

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
  "action": "government.usgis_city_gis_dosym_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City GIS

`government.usgis_city_gis_dosym_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Korterra2"` |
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
  "action": "government.usgis_city_gis_dosym_rows.get",
  "inputs": {
    "service": "Korterra2",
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

