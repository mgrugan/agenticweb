# Planning

Public records and map data published by Planning in the United States: Dominion Blvd Toll Signs, ElectionGeography public, GreatBridgeHistoricGatewayOverlay.

- **Category:** government
- **Website:** https://services1.arcgis.com/OAphVRUvJVpBRovs/arcgis/rest/services
- **API:** https://services1.arcgis.com/OAphVRUvJVpBRovs/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### ElectionGeography public (Planning)

`government.usgis_planning_oaphv_top2.get` · `GET /services/ElectionGeography_public_2f1a9e563570437e9374bc4c8ee4ad0a/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

A public feature layer view used by election staff to share information about election geography with the public.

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
  "action": "government.usgis_planning_oaphv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GreatBridgeHistoricGatewayOverlay (Planning)

`government.usgis_planning_oaphv_top3.get` · `GET /services/GreatBridgeHistoricGatewayOverlay/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Great Bridge Historic Gateway Overlay District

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
  "action": "government.usgis_planning_oaphv_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape
- `/services/Dominion_Blvd_Toll_Signs/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

