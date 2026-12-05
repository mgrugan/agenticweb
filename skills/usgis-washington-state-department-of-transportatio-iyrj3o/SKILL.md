# Washington State Department of Transportation

Public records and map data published by Washington State Department of Transportation in the United States: Agricultural Production Regions, Sandy Williams Connecting Communities - Communities of Focus (Version 1.0), Zero-Emission Freight Corridor Strategy Phase4 Cor….

- **Category:** government
- **Website:** https://services.arcgis.com/IYrj3otxNjPsrTRD/arcgis/rest/services
- **API:** https://services.arcgis.com/IYrj3otxNjPsrTRD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington State Department of Transp…

`government.usgis_washington_sta_services.list` · `GET /services` · passed 3/3 live tests, ~640 ms

List the map data services published by Washington State Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Agricultural Production Regions (Washington State Department of Transportation)

`government.usgis_washington_sta_top1.get` · `GET /services/WSDOT_Ag_Production_Regions/FeatureServer/1/query` · passed 3/3 live tests, ~174 ms

Agriculture production region layers include: Grapes/Wine, Apples, Potatoes, Raspberries, Wheat, Dairy Facilities, Shellfish Locations & Growing Regions, and Commercial Fish Activities.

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
  "action": "government.usgis_washington_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sandy Williams Connecting Communities - Communities of Focus (Version 1.0) (W…

`government.usgis_washington_sta_top2.get` · `GET /services/Active_Transportation_Sandy_Williams_Equity_Needs_V2_Full_Geography/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Identifying communities of focus for the purpose of project selection for the Sandy Williams Connecting Communities Program.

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
  "action": "government.usgis_washington_sta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zero-Emission Freight Corridor Strategy Phase4 Corridors (Washington State De…

`government.usgis_washington_sta_top3.get` · `GET /services/Zero_Emission_Freight__ZEF__Corridor_Strategy/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Zero-Emission Freight (ZEF) Corridor Strategy Phase4 Corridors Web Layer.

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
  "action": "government.usgis_washington_sta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Washington State Department of Tran…

`government.usgis_washington_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~98 ms

Get rows from any data layer published by Washington State Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WSDOT_Ag_Production_Regions"` |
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
  "action": "government.usgis_washington_sta_rows.get",
  "inputs": {
    "service": "WSDOT_Ag_Production_Regions",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

