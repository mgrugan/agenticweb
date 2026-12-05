# CAL FIRE

Public records and map data published by CAL FIRE in the United States: CPUC HFTD - Zone 1 (CAL FIRE High Hazard Zones Tier1), IOU Service Territories, California Congressional Districts 2021.

- **Category:** government
- **Website:** https://services2.arcgis.com/VofPZYDe2pLxSP5G/arcgis/rest/services
- **API:** https://services2.arcgis.com/VofPZYDe2pLxSP5G/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CAL FIRE

`government.usgis_cal_fire_vofpz_services.list` · `GET /services` · passed 3/3 live tests, ~757 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cal_fire_vofpz_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CPUC HFTD - Zone 1 (CAL FIRE High Hazard Zones Tier1) (CAL FIRE)

`government.usgis_cal_fire_vofpz_top1.get` · `GET /services/Zone_1_CAL_FIRE_High_Hazard_Zones_Tier1/FeatureServer/0/query` · passed 3/3 live tests, ~49 ms

CPUC Commission adopted as HFTD Zone 1 the Tier 1 of High-Hazard Zones (HHZs) from the United States Forest Service (USFS) and California Department of Forestry and Fire Protection (CAL FIRE) joint map of Tree Mortality HHZs.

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
  "action": "government.usgis_cal_fire_vofpz_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IOU Service Territories (CAL FIRE)

`government.usgis_cal_fire_vofpz_top2.get` · `GET /services/IOU_Service_Territories/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

This layer represents Investor-Owned Utilities (IOUs) electric service territories in the state of California.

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
  "action": "government.usgis_cal_fire_vofpz_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Congressional Districts 2021 (CAL FIRE)

`government.usgis_cal_fire_vofpz_top3.get` · `GET /services/California_Congressional_Districts_2021/FeatureServer/5/query` · passed 3/3 live tests, ~71 ms

CD_Final_2021_12_20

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
  "action": "government.usgis_cal_fire_vofpz_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by CAL FIRE

`government.usgis_cal_fire_vofpz_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zone_1_CAL_FIRE_High_Hazard_Zones_Tier1"` |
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
  "action": "government.usgis_cal_fire_vofpz_rows.get",
  "inputs": {
    "service": "Zone_1_CAL_FIRE_High_Hazard_Zones_Tier1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

