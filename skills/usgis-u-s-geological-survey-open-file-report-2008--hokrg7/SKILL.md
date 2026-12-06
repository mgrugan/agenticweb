# U.S. Geological Survey Open-File Report 2008-1154

Public records and map data published by U.S. Geological Survey Open-File Report 2008-1154 in the United States: USA Karst (Features), Appalachian Karst.

- **Category:** government
- **Website:** https://services.arcgis.com/hoKRg7d6zCP8hwp2/arcgis/rest/services
- **API:** https://services.arcgis.com/hoKRg7d6zCP8hwp2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Geological Survey Open-File Repo…

`government.usgis_u_s_geological_services.list` · `GET /services` · passed 3/3 live tests, ~163 ms

List the map data services published by U.S. Geological Survey Open-File Report 2008-1154

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_geological_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### USA Karst (Features) (U.S. Geological Survey Open-File Report 2008-1154)

`government.usgis_u_s_geological_top1.get` · `GET /services/uskarst/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Hosted feature layer showing karst areas in the United States based on the USGS karst map.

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
  "action": "government.usgis_u_s_geological_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Appalachian Karst (U.S. Geological Survey Open-File Report 2008-1154)

`government.usgis_u_s_geological_top2.get` · `GET /services/Appalachian_Karst_Features/FeatureServer/0/query` · passed 3/3 live tests, ~49 ms

Preliminary Map of Potentially Karstic Carbonate Rocks in the Central and Southern Appalachian States.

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
  "action": "government.usgis_u_s_geological_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Geological Survey Open-File Re…

`government.usgis_u_s_geological_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~46 ms

Get rows from any data layer published by U.S. Geological Survey Open-File Report 2008-1154

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"uskarst"` |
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
  "action": "government.usgis_u_s_geological_rows.get",
  "inputs": {
    "service": "uskarst",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

