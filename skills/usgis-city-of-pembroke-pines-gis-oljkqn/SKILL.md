# City of Pembroke Pines GIS

Public records and map data published by City of Pembroke Pines GIS in the United States: Addressing Energov WFL1, Energov Inspections, Water System Viewer.

- **Category:** government
- **Website:** https://services6.arcgis.com/OlJkQnf39yF1a7pM/arcgis/rest/services
- **API:** https://services6.arcgis.com/OlJkQnf39yF1a7pM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Pembroke Pines GIS

`government.usgis_city_of_pembro_services.list` · `GET /services` · passed 3/3 live tests, ~206 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_pembro_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Addressing Energov WFL1 (City of Pembroke Pines GIS)

`government.usgis_city_of_pembro_top1.get` · `GET /services/Addressing_Energov_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~65 ms

This web map data-set is a point and polygon representation of City of Pembroke Pines addressing and parcels. The app is to be used by field and office staff to review and verify location and other information about the city's addressing and parcels.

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
  "action": "government.usgis_city_of_pembro_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Energov Inspections (City of Pembroke Pines GIS)

`government.usgis_city_of_pembro_top2.get` · `GET /services/Energov_Inspections/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Layer for Energov Inspections and Parcels.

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
  "action": "government.usgis_city_of_pembro_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water System Viewer (City of Pembroke Pines GIS)

`government.usgis_city_of_pembro_top3.get` · `GET /services/Water_System_Editor_Viewer/FeatureServer/14/query` · passed 3/3 live tests, ~101 ms

This is a viewer only layer of the Potable Water System. This Layer is indented for use by the Utilities and other departments as deemed necessary.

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
  "action": "government.usgis_city_of_pembro_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Pembroke Pines GIS

`government.usgis_city_of_pembro_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Addressing_Energov_WFL1"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_city_of_pembro_rows.get",
  "inputs": {
    "service": "Addressing_Energov_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

