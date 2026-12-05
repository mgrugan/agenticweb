# Otterbein University provided resources for map construction.

Public records and map data published by Otterbein University provided resources for map construction. in the United States: Otterbein NatureRX WFL1, Winter10 WFL1, Sports2 WFL1.

- **Category:** government
- **Website:** https://services7.arcgis.com/NnkALhRxB1KWpSJJ/arcgis/rest/services
- **API:** https://services7.arcgis.com/NnkALhRxB1KWpSJJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Otterbein University provided resourc…

`government.usgis_otterbein_univ_services.list` · `GET /services` · passed 3/3 live tests, ~656 ms

List the map data services published by Otterbein University provided resources for map construction.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_otterbein_univ_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Otterbein NatureRX WFL1 (Otterbein University provided resources for map cons…

`government.usgis_otterbein_univ_top1.get` · `GET /services/Otterbein_NatureRX_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

This map was created as part of a campus NatureRx initiative at Otterbein University. The goal of the project is to help encourage students, faculty, and staff to spend more time outdoors because of the benefits to mental and physical health.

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
  "action": "government.usgis_otterbein_univ_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Winter10 WFL1 (Otterbein University provided resources for map construction.)

`government.usgis_otterbein_univ_top2.get` · `GET /services/Winter10_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~88 ms

This map was created as part of a campus NatureRx initiative at Otterbein University. The goal of the project is to help encourage students, faculty, and staff to spend more time outdoors because of the benefits to mental and physical health. This map shows things to do outside during winter.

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
  "action": "government.usgis_otterbein_univ_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sports2 WFL1 (Otterbein University provided resources for map construction.)

`government.usgis_otterbein_univ_top3.get` · `GET /services/Sports2_WFL1/FeatureServer/3/query` · passed 3/3 live tests, ~90 ms

This map was created as part of a campus NatureRx initiative at Otterbein University. The goal of the project is to help encourage students, faculty, and staff to spend more time outdoors because of benefits to mental and physical health. This map shows opportunities near campus to participate in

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
  "action": "government.usgis_otterbein_univ_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Otterbein University provided resou…

`government.usgis_otterbein_univ_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by Otterbein University provided resources for map construction.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Otterbein_NatureRX_WFL1"` |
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
  "action": "government.usgis_otterbein_univ_rows.get",
  "inputs": {
    "service": "Otterbein_NatureRX_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

