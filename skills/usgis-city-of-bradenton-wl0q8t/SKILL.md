# City of Bradenton

Public records and map data published by City of Bradenton in the United States: Layers WFL 202107, Centerlines (Manatee County), Zoning CoB.

- **Category:** government
- **Website:** https://services6.arcgis.com/wl0q8tN2gn8MMx1p/arcgis/rest/services
- **API:** https://services6.arcgis.com/wl0q8tN2gn8MMx1p/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Bradenton

`government.usgis_city_of_braden_services.list` · `GET /services` · passed 3/3 live tests, ~295 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_braden_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Layers WFL 202107 (City of Bradenton)

`government.usgis_city_of_braden_top1.get` · `GET /services/Layers_WFL_202107/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

This feature collection includes layers for showcasing Land Development within the City of Bradenton.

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
  "action": "government.usgis_city_of_braden_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Bradenton

`government.usgis_city_of_braden_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Layers_WFL_202107"` |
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
  "action": "government.usgis_city_of_braden_rows.get",
  "inputs": {
    "service": "Layers_WFL_202107",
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

- `/services/centerline/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Zoning_CoB/FeatureServer/0/query`: failed live test: site returned an error

