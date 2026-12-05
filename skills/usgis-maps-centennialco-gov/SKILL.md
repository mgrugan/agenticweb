# maps.centennialco.gov

Public records and map data published by maps.centennialco.gov in the United States: Airport Influence Area, Streetlights, Subdivisions.

- **Category:** government
- **Website:** https://maps.centennialco.gov/arcgis/rest/services
- **API:** https://maps.centennialco.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.centennialco.gov

`government.usgis_maps_centennia_services.list` · `GET /services` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_centennia_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Airport Influence Area (maps.centennialco.gov)

`government.usgis_maps_centennia_top1.get` · `GET /services/Airport_Influence_Area/FeatureServer/0/query` · passed 3/3 live tests, ~554 ms

Airport Influence Area, published by maps.centennialco.gov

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
  "action": "government.usgis_maps_centennia_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streetlights (maps.centennialco.gov)

`government.usgis_maps_centennia_top2.get` · `GET /services/Streetlights/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Streetlights IREA and Xcel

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
  "action": "government.usgis_maps_centennia_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Subdivisions (maps.centennialco.gov)

`government.usgis_maps_centennia_top3.get` · `GET /services/Subdivisions/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Sourced from LGIM (AdministrativeArea dataset)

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
  "action": "government.usgis_maps_centennia_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by maps.centennialco.gov

`government.usgis_maps_centennia_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~555 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Airport_Influence_Area"` |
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
  "action": "government.usgis_maps_centennia_rows.get",
  "inputs": {
    "service": "Airport_Influence_Area",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.centennialco.gov.

