# Port of Oakland

Public records and map data published by Port of Oakland in the United States: WatershedSystem, SB1000 EJ Individual Indicators 20230915, NCPC Merged Police Beats.

- **Category:** government
- **Website:** https://services.arcgis.com/9tC74aDHuml0x5Yz/arcgis/rest/services
- **API:** https://services.arcgis.com/9tC74aDHuml0x5Yz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Port of Oakland

`government.usgis_port_of_oaklan_services.list` · `GET /services` · passed 3/3 live tests, ~2166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_port_of_oaklan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WatershedSystem (Port of Oakland)

`government.usgis_port_of_oaklan_top1.get` · `GET /services/WatershedSystem/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Watershed 2019 (View only Watershed layers) Capabilities: Extract, Query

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
  "action": "government.usgis_port_of_oaklan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SB1000 EJ Individual Indicators 20230915 (Port of Oakland)

`government.usgis_port_of_oaklan_top2.get` · `GET /services/SB1000_EJ_Individual_Indicators_20230915/FeatureServer/0/query` · passed 3/3 live tests, ~265 ms

Entire set of SB1000 environmental justice indicators mapped by composite score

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
  "action": "government.usgis_port_of_oaklan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Port of Oakland

`government.usgis_port_of_oaklan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WatershedSystem"` |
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
  "action": "government.usgis_port_of_oaklan_rows.get",
  "inputs": {
    "service": "WatershedSystem",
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

## Not used

- `/services/NCPC_Merged_Police_Beats/FeatureServer/0/query`: failed live test: site returned an error

