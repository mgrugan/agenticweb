# Ark-Tex Council of Governments (ATCOG)

Public records and map data published by Ark-Tex Council of Governments (ATCOG) in the United States: TDEM DD6 Web Map WFL1, Fire Departments, Roads.

- **Category:** government
- **Website:** https://services3.arcgis.com/lrBbpth805k9reJi/arcgis/rest/services
- **API:** https://services3.arcgis.com/lrBbpth805k9reJi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ark-Tex Council of Governments (ATCOG)

`government.usgis_ark_tex_counci_services.list` · `GET /services` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ark_tex_counci_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TDEM DD6 Web Map WFL1 (Ark-Tex Council of Governments (ATCOG))

`government.usgis_ark_tex_counci_top1.get` · `GET /services/TDEM_DD6_Web_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~97 ms

TDEM DD6 Web Map WFL1, published by Ark-Tex Council of Governments (ATCOG)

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
  "action": "government.usgis_ark_tex_counci_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roads (Ark-Tex Council of Governments (ATCOG))

`government.usgis_ark_tex_counci_top3.get` · `GET /services/Roads/FeatureServer/1/query` · passed 3/3 live tests, ~119 ms

Roads within the Ark-Tex Council of Governments region.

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
  "action": "government.usgis_ark_tex_counci_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ark-Tex Council of Governments (ATCOG)

`government.usgis_ark_tex_counci_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TDEM_DD6_Web_Map_WFL1"` |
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
  "action": "government.usgis_ark_tex_counci_rows.get",
  "inputs": {
    "service": "TDEM_DD6_Web_Map_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Fire_Departments/FeatureServer/0/query`: failed live test: site returned an error

