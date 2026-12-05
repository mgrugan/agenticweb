# Buchanan County GIS

Public records and map data published by Buchanan County GIS in the United States: Sex Offender Map, CommissionerDistrictsServiceFinal.

- **Category:** government
- **Website:** https://services2.arcgis.com/wTcQ72xtx5Lnk2YJ/arcgis/rest/services
- **API:** https://services2.arcgis.com/wTcQ72xtx5Lnk2YJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Buchanan County GIS

`government.usgis_buchanan_count_services.list` · `GET /services` · passed 3/3 live tests, ~254 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_buchanan_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sex Offender Map (Buchanan County GIS)

`government.usgis_buchanan_count_top1.get` · `GET /services/Sex_Offender_Map_WFL1/FeatureServer/13/query` · passed 3/3 live tests, ~74 ms

This is a web map displaying the Sex Offenders in Buchanan County, MO. Along with schools, daycares, parks and property boundaries.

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
  "action": "government.usgis_buchanan_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CommissionerDistrictsServiceFinal (Buchanan County GIS)

`government.usgis_buchanan_count_top2.get` · `GET /services/CommissionerDistrictsServiceFinal/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Buchanan County, MO Commissioner Districts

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
  "action": "government.usgis_buchanan_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Buchanan County GIS

`government.usgis_buchanan_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Sex_Offender_Map_WFL1"` |
| `layer` | yes | integer | `13` |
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
  "action": "government.usgis_buchanan_count_rows.get",
  "inputs": {
    "service": "Sex_Offender_Map_WFL1",
    "layer": 13,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

