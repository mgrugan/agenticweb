# Missoula County Public Works Department - (406) 258-4753

Public records and map data published by Missoula County Public Works Department - (406) 258-4753 in the United States: Lake County Parcels: Updated Monthly, Roads NG911 Current, Addresses NG911 Access Current.

- **Category:** government
- **Website:** https://services2.arcgis.com/qQ6tqy9VSUry3ySt/arcgis/rest/services
- **API:** https://services2.arcgis.com/qQ6tqy9VSUry3ySt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Missoula County Public Works Departme…

`government.usgis_missoula_count_services.list` · `GET /services` · passed 3/3 live tests, ~639 ms

List the map data services published by Missoula County Public Works Department - (406) 258-4753

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_missoula_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lake County Parcels: Updated Monthly (Missoula County Public Works Department…

`government.usgis_missoula_count_top1.get` · `GET /services/9_1_2020_Lake_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

Land ownership information that is tied to the Montana Department of Revenue's ORION database and available for a variety of mapping and query purposes.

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
  "action": "government.usgis_missoula_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roads NG911 Current (Missoula County Public Works Department - (406) 258-4753)

`government.usgis_missoula_count_top2.get` · `GET /services/Roads_Current/FeatureServer/841/query` · passed 3/3 live tests, ~177 ms

Roads NG911 Current, published by Missoula County Public Works Department - (406) 258-4753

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
  "action": "government.usgis_missoula_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Addresses NG911 Access Current (Missoula County Public Works Department - (40…

`government.usgis_missoula_count_top3.get` · `GET /services/Addresses_Road/FeatureServer/156/query` · passed 3/3 live tests, ~82 ms

Direct copy of ArcGIS Pro address layer. To be used as an up-to-date base for all department-specific maps.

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
  "action": "government.usgis_missoula_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Missoula County Public Works Depart…

`government.usgis_missoula_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~55 ms

Get rows from any data layer published by Missoula County Public Works Department - (406) 258-4753

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"9_1_2020_Lake_Parcels"` |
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
  "action": "government.usgis_missoula_count_rows.get",
  "inputs": {
    "service": "9_1_2020_Lake_Parcels",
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

