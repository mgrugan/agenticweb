# Midpen GIS

Public records and map data published by Midpen GIS in the United States: Equestrian-only trail, Hiking-only trail, Hiking-bicycling-equestrian trail.

- **Category:** government
- **Website:** https://services2.arcgis.com/qmhndvC947rDNl6t/arcgis/rest/services
- **API:** https://services2.arcgis.com/qmhndvC947rDNl6t/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Midpen GIS

`government.usgis_midpen_gis_qmh_services.list` · `GET /services` · passed 3/3 live tests, ~388 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_midpen_gis_qmh_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Equestrian-only trail (Midpen GIS)

`government.usgis_midpen_gis_qmh_top1.get` · `GET /services/Equestrian-only-trail/FeatureServer/0/query` · passed 3/3 live tests, ~224 ms

Midpen equestrian-only trails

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
  "action": "government.usgis_midpen_gis_qmh_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hiking-only trail (Midpen GIS)

`government.usgis_midpen_gis_qmh_top2.get` · `GET /services/Hiking-only_trails/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Midpen hiking-only trails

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
  "action": "government.usgis_midpen_gis_qmh_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hiking-bicycling-equestrian trail (Midpen GIS)

`government.usgis_midpen_gis_qmh_top3.get` · `GET /services/Hiking-bicycling-equestrian-trail/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

Midpen hiking, bicycling, equestrian trails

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
  "action": "government.usgis_midpen_gis_qmh_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Midpen GIS

`government.usgis_midpen_gis_qmh_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Equestrian-only-trail"` |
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
  "action": "government.usgis_midpen_gis_qmh_rows.get",
  "inputs": {
    "service": "Equestrian-only-trail",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

