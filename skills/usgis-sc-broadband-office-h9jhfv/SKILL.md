# SC Broadband Office

Public records and map data published by SC Broadband Office in the United States: CityofYorkSC Zoning, TownofFortMillSC Zoning, CityofTegaCaySC Zoning.

- **Category:** government
- **Website:** https://services8.arcgis.com/h9JHFVWvWofKfQhH/arcgis/rest/services
- **API:** https://services8.arcgis.com/h9JHFVWvWofKfQhH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by SC Broadband Office

`government.usgis_sc_broadband_o_services.list` · `GET /services` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sc_broadband_o_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityofYorkSC Zoning (SC Broadband Office)

`government.usgis_sc_broadband_o_top1.get` · `GET /services/CityofYorkSC_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

City of York, SC zoning layer and overlay boundaries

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
  "action": "government.usgis_sc_broadband_o_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TownofFortMillSC Zoning (SC Broadband Office)

`government.usgis_sc_broadband_o_top2.get` · `GET /services/TownofFortMillSC_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~59 ms

Town of Fort Mill, SC zoning and overlay boundaries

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
  "action": "government.usgis_sc_broadband_o_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CityofTegaCaySC Zoning (SC Broadband Office)

`government.usgis_sc_broadband_o_top3.get` · `GET /services/CityofTegaCaySC_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

City of Tega Cay, SC zoning and overlay boundaries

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
  "action": "government.usgis_sc_broadband_o_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by SC Broadband Office

`government.usgis_sc_broadband_o_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityofYorkSC_Zoning"` |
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
  "action": "government.usgis_sc_broadband_o_rows.get",
  "inputs": {
    "service": "CityofYorkSC_Zoning",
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

