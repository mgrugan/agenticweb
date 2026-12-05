# Property Information Resources (PIR) at Tufts University

Public records and map data published by Property Information Resources (PIR) at Tufts University in the United States: Tufts University Campus Basemap, Tufts Final.

- **Category:** government
- **Website:** https://services7.arcgis.com/UlEfxLrnpFcC1i8z/arcgis/rest/services
- **API:** https://services7.arcgis.com/UlEfxLrnpFcC1i8z/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Property Information Resources (PIR) …

`government.usgis_property_infor_services.list` · `GET /services` · passed 3/3 live tests, ~182 ms

List the map data services published by Property Information Resources (PIR) at Tufts University

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_property_infor_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tufts University Campus Basemap (Property Information Resources (PIR) at Tuft…

`government.usgis_property_infor_top1.get` · `GET /services/Tufts_University_Basemap/FeatureServer/1/query` · passed 3/3 live tests, ~93 ms

Tufts University campus basemap layers for mapping, planning, and campus operations across multiple campuses.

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
  "action": "government.usgis_property_infor_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Property Information Resources (PIR…

`government.usgis_property_infor_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Property Information Resources (PIR) at Tufts University

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Tufts_University_Basemap"` |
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
  "action": "government.usgis_property_infor_rows.get",
  "inputs": {
    "service": "Tufts_University_Basemap",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Tufts_Final/FeatureServer/0/query`: failed live test: site returned an error

