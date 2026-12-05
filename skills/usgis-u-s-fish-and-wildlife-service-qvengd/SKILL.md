# U.S. Fish and Wildlife Service

Public records and map data published by U.S. Fish and Wildlife Service in the United States: FWS HQ ES Critical Habitat, FWS National Realty Tracts Simplified, Alaska National Wildlife Refuge Land Status.

- **Category:** government
- **Website:** https://services.arcgis.com/QVENGdaPbd4LUkLV/arcgis/rest/services
- **API:** https://services.arcgis.com/QVENGdaPbd4LUkLV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Fish and Wildlife Service

`government.usgis_u_s_fish_and_w_services.list` · `GET /services` · passed 3/3 live tests, ~3822 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_fish_and_w_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FWS HQ ES Critical Habitat (U.S. Fish and Wildlife Service)

`government.usgis_u_s_fish_and_w_top1.get` · `GET /services/USFWS_Critical_Habitat/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

A specific geographic area(s) that contains features essential for the conservation of a threatened or endangered species and that may require special management and protection.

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
  "action": "government.usgis_u_s_fish_and_w_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FWS National Realty Tracts Simplified (U.S. Fish and Wildlife Service)

`government.usgis_u_s_fish_and_w_top2.get` · `GET /services/FWSInterest_Simplified_Authoritative/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

This data set depicts simplified boundaries of lands administered by the U.S. Fish and Wildlife Service including National Wildlife Refuges, National Fish Hatcheries, FWS administrative sites, and other conservation areas.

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
  "action": "government.usgis_u_s_fish_and_w_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Alaska National Wildlife Refuge Land Status (U.S. Fish and Wildlife Service)

`government.usgis_u_s_fish_and_w_top3.get` · `GET /services/FWS_R7_Realty_NWR_Land_Status_feature_layer/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

This service provides Alaska National Wildlife Refuge land status and estate records, including surface and subsurface ownership, conveyance information, and refuge management details.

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
  "action": "government.usgis_u_s_fish_and_w_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Fish and Wildlife Service

`government.usgis_u_s_fish_and_w_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"USFWS_Critical_Habitat"` |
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
  "action": "government.usgis_u_s_fish_and_w_rows.get",
  "inputs": {
    "service": "USFWS_Critical_Habitat",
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

