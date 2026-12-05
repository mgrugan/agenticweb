# Texas General Land Office

Public records and map data published by Texas General Land Office in the United States: Texas Submerged Land Tracts, Major Cities, Counties Where Bars Can Reopen.

- **Category:** government
- **Website:** https://services1.arcgis.com/YWG34dhJxrbxQWdF/arcgis/rest/services
- **API:** https://services1.arcgis.com/YWG34dhJxrbxQWdF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Texas General Land Office

`government.usgis_texas_general_services.list` · `GET /services` · passed 3/3 live tests, ~420 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_texas_general_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Texas Submerged Land Tracts (Texas General Land Office)

`government.usgis_texas_general_top1.get` · `GET /services/Texas_Submerged_Land_Tracts/FeatureServer/7/query` · passed 3/3 live tests, ~35 ms

Original Texas Land Survey of Submerged Lands . State-owned tracts in bays and gulf waters - three marine leagues (about 10.3 miles) into the Gulf of Mexico.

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
  "action": "government.usgis_texas_general_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Major Cities (Texas General Land Office)

`government.usgis_texas_general_top2.get` · `GET /services/Major_Cities/FeatureServer/0/query` · passed 3/3 live tests, ~36 ms

City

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
  "action": "government.usgis_texas_general_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Counties Where Bars Can Reopen (Texas General Land Office)

`government.usgis_texas_general_top3.get` · `GET /services/Texas_Bars_by_County_Edit_Layer_2/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

Texas Counties approved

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
  "action": "government.usgis_texas_general_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Texas General Land Office

`government.usgis_texas_general_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Texas_Submerged_Land_Tracts"` |
| `layer` | yes | integer | `7` |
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
  "action": "government.usgis_texas_general_rows.get",
  "inputs": {
    "service": "Texas_Submerged_Land_Tracts",
    "layer": 7,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

