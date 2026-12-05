# County of Huron

Public records and map data published by County of Huron in the United States: Municipal 911 Address, Parks, Planning Landuse Rural.

- **Category:** government
- **Website:** https://services1.arcgis.com/Nl1VlZHemqspPW1n/arcgis/rest/services
- **API:** https://services1.arcgis.com/Nl1VlZHemqspPW1n/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of Huron

`government.usgis_county_of_huro_services.list` · `GET /services` · passed 3/3 live tests, ~174 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_huro_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal 911 Address (County of Huron)

`government.usgis_county_of_huro_top1.get` · `GET /services/Municipal_911_Address/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Municipal 911 Address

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
  "action": "government.usgis_county_of_huro_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parks (County of Huron)

`government.usgis_county_of_huro_top2.get` · `GET /services/Parks/FeatureServer/0/query` · passed 3/3 live tests, ~208 ms

Parks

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
  "action": "government.usgis_county_of_huro_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Planning Landuse Rural (County of Huron)

`government.usgis_county_of_huro_top3.get` · `GET /services/Planning_Landuse_Rural/FeatureServer/0/query` · passed 3/3 live tests, ~338 ms

Planning - Landuse Rural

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
  "action": "government.usgis_county_of_huro_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of Huron

`government.usgis_county_of_huro_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Municipal_911_Address"` |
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
  "action": "government.usgis_county_of_huro_rows.get",
  "inputs": {
    "service": "Municipal_911_Address",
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

