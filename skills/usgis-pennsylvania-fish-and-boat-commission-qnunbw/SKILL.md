# Pennsylvania Fish and Boat Commission

Public records and map data published by Pennsylvania Fish and Boat Commission in the United States: College Stormwater Public Viewing, Pennsylvania Public Lands, Fishing and Boating Access.

- **Category:** government
- **Website:** https://services8.arcgis.com/qnunbWxvlJsj1oVm/arcgis/rest/services
- **API:** https://services8.arcgis.com/qnunbWxvlJsj1oVm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pennsylvania Fish and Boat Commission

`government.usgis_pennsylvania_f_services.list` · `GET /services` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pennsylvania_f_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### College Stormwater Public Viewing (Pennsylvania Fish and Boat Commission)

`government.usgis_pennsylvania_f_top1.get` · `GET /services/College_Stormwater_Public_Viewing/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Layer group of stormwater features within College Township. Last update 3/26/2021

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
  "action": "government.usgis_pennsylvania_f_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Pennsylvania Public Lands (Pennsylvania Fish and Boat Commission)

`government.usgis_pennsylvania_f_top2.get` · `GET /services/Pennsylvania_Public_Lands/FeatureServer/25/query` · passed 3/3 live tests, ~68 ms

Pennsylvania Public Lands, published by Pennsylvania Fish and Boat Commission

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
  "action": "government.usgis_pennsylvania_f_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fishing and Boating Access (Pennsylvania Fish and Boat Commission)

`government.usgis_pennsylvania_f_top3.get` · `GET /services/Fishing_and_Boating_Access/FeatureServer/20/query` · passed 3/3 live tests, ~71 ms

Mapping of the location of access areas throughout Pennsylvania, promotion of fishing and boating opportunities in Pennsylvania, key data layer in numerous maps, guides and brochures produced by the PFBC.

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
  "action": "government.usgis_pennsylvania_f_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pennsylvania Fish and Boat Commission

`government.usgis_pennsylvania_f_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"College_Stormwater_Public_Viewing"` |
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
  "action": "government.usgis_pennsylvania_f_rows.get",
  "inputs": {
    "service": "College_Stormwater_Public_Viewing",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

