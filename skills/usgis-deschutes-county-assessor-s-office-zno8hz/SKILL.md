# Deschutes County - Assessor's Office

Public records and map data published by Deschutes County - Assessor's Office in the United States: Emergency Response OEM Public, Taxlot Assessor Account ViewLayer, Taxlots.

- **Category:** government
- **Website:** https://services1.arcgis.com/znO8Hz1SuVVohYhZ/arcgis/rest/services
- **API:** https://services1.arcgis.com/znO8Hz1SuVVohYhZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Deschutes County - Assessor's Office

`government.usgis_deschutes_coun_services.list` · `GET /services` · passed 3/3 live tests, ~253 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_deschutes_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Emergency Response OEM Public (Deschutes County - Assessor's Office)

`government.usgis_deschutes_coun_top1.get` · `GET /services/Emergency_Response_OEM_Public/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

This service contains information regarding wildfires in urban areas.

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
  "action": "government.usgis_deschutes_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Taxlot Assessor Account ViewLayer (Deschutes County - Assessor's Office)

`government.usgis_deschutes_coun_top2.get` · `GET /services/Taxlot_Assessor_Account_view/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

Deschutes County Taxlots and related GIS Assessor Account Table data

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
  "action": "government.usgis_deschutes_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Taxlots (Deschutes County - Assessor's Office)

`government.usgis_deschutes_coun_top3.get` · `GET /services/Taxlots/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Deschutes County Taxlot Features and Related Tables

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
  "action": "government.usgis_deschutes_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Deschutes County - Assessor's Office

`government.usgis_deschutes_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~80 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Emergency_Response_OEM_Public"` |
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
  "action": "government.usgis_deschutes_coun_rows.get",
  "inputs": {
    "service": "Emergency_Response_OEM_Public",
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

