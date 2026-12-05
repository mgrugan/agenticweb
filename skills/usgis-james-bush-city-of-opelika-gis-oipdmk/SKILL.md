# James Bush City of Opelika GIS

Public records and map data published by James Bush City of Opelika GIS in the United States: Opelika City Limits, Boy Scout Map, Blake Kelley Project 071621.

- **Category:** government
- **Website:** https://services9.arcgis.com/oIPDMkN2TMc8hGa1/arcgis/rest/services
- **API:** https://services9.arcgis.com/oIPDMkN2TMc8hGa1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by James Bush City of Opelika GIS

`government.usgis_james_bush_cit_services.list` · `GET /services` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_james_bush_cit_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Opelika City Limits (James Bush City of Opelika GIS)

`government.usgis_james_bush_cit_top1.get` · `GET /services/Opelika_City_Limits/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

Opelika Alabama City Limits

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
  "action": "government.usgis_james_bush_cit_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Boy Scout Map (James Bush City of Opelika GIS)

`government.usgis_james_bush_cit_top2.get` · `GET /services/Boy_Scout_Map/FeatureServer/0/query` · passed 3/3 live tests, ~185 ms

Updated Boy Scout Map w/ Domains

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
  "action": "government.usgis_james_bush_cit_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Blake Kelley Project 071621 (James Bush City of Opelika GIS)

`government.usgis_james_bush_cit_top3.get` · `GET /services/Blake_Kelley_Project_071621/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Basic outline of Blake Kelley properties im Coosa County Alabama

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
  "action": "government.usgis_james_bush_cit_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by James Bush City of Opelika GIS

`government.usgis_james_bush_cit_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Opelika_City_Limits"` |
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
  "action": "government.usgis_james_bush_cit_rows.get",
  "inputs": {
    "service": "Opelika_City_Limits",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

