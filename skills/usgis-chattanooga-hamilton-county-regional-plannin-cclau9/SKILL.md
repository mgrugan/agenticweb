# Chattanooga-Hamilton County Regional Planning Agency (RPA)

Public records and map data published by Chattanooga-Hamilton County Regional Planning Agency (RPA) in the United States: 2050 RTP Basefile, FCP 2050RTP Universe of Projects 1 Dashboard, FCP 2050RTP Universe of Projects point.

- **Category:** government
- **Website:** https://services2.arcgis.com/cclAu9OKhOfjeUdr/arcgis/rest/services
- **API:** https://services2.arcgis.com/cclAu9OKhOfjeUdr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Chattanooga-Hamilton County Regional …

`government.usgis_chattanooga_ha_services.list` · `GET /services` · passed 3/3 live tests, ~792 ms

List the map data services published by Chattanooga-Hamilton County Regional Planning Agency (RPA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_chattanooga_ha_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2050 RTP Basefile (Chattanooga-Hamilton County Regional Planning Agency (RPA))

`government.usgis_chattanooga_ha_top1.get` · `GET /services/2050_RTP_Basefile/FeatureServer/25/query` · passed 3/3 live tests, ~146 ms

Basemap files for 2050 RTP Online Maps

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
  "action": "government.usgis_chattanooga_ha_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FCP 2050RTP Universe of Projects 1 Dashboard (Chattanooga-Hamilton County Reg…

`government.usgis_chattanooga_ha_top2.get` · `GET /services/FCP_2050RTP_Universe_of_Projects_1_Buffer_100/FeatureServer/0/query` · passed 3/3 live tests, ~287 ms

FCP 2050RTP Universe of Projects 1 Dashboard, published by Chattanooga-Hamilton County Regional Planning Agency (RPA)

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
  "action": "government.usgis_chattanooga_ha_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FCP 2050RTP Universe of Projects point (Chattanooga-Hamilton County Regional …

`government.usgis_chattanooga_ha_top3.get` · `GET /services/FCP_2050RTP_Universe_of_Projects_point/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

FCP_2050RTP_Universe_of_Projects_point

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
  "action": "government.usgis_chattanooga_ha_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Chattanooga-Hamilton County Regiona…

`government.usgis_chattanooga_ha_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~79 ms

Get rows from any data layer published by Chattanooga-Hamilton County Regional Planning Agency (RPA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2050_RTP_Basefile"` |
| `layer` | yes | integer | `25` |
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
  "action": "government.usgis_chattanooga_ha_rows.get",
  "inputs": {
    "service": "2050_RTP_Basefile",
    "layer": 25,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

