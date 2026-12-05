# U.S. Census Bureau

Public records and map data published by U.S. Census Bureau in the United States: LRL OPS PublicWaterInfo, LRL PublicInfo Contour G, LRL PublicInfo Contour G CarrCreek.

- **Category:** government
- **Website:** https://services2.arcgis.com/Gxjpth7iW1Xoiixo/arcgis/rest/services
- **API:** https://services2.arcgis.com/Gxjpth7iW1Xoiixo/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Bureau

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~236 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_census_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LRL OPS PublicWaterInfo (U.S. Census Bureau)

`government.usgis_u_s_census_bur_top1.get` · `GET /services/LRL_OPS_PublicWaterInfo/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

USACE LRL (Louisville) District data showing water management data. Feature layers containing data from various sources. This data includes: daily lake report (today's pool, summer pool, flood pool), water managment data (inflow, outflow), release forecast, water quality info (water temperature, and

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
  "action": "government.usgis_u_s_census_bur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LRL PublicInfo Contour G (U.S. Census Bureau)

`government.usgis_u_s_census_bur_top2.get` · `GET /services/LRL_PublicInfo_Contour_G/FeatureServer/8/query` · passed 3/3 live tests, ~113 ms

USACE LRL (Louisville) District data showing summer pool and elevations to allow the public to visualize water levels at boat ramps. Feature layers containing data from field office. Projects in this dataset include Barren River, Brookville Lake, Buckhorn Lake, Caesar Creek Lake, Cagles Mill Lake, C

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
  "action": "government.usgis_u_s_census_bur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LRL PublicInfo Contour G CarrCreek (U.S. Census Bureau)

`government.usgis_u_s_census_bur_top3.get` · `GET /services/LRL_PublicInfo_Contour_G_CarrCreek/FeatureServer/8/query` · passed 3/3 live tests, ~127 ms

USACE LRL (Louisville) District data showing summer pool and elevations to allow the public to visualize water levels at boat ramps. Feature layers containing data from field office. Projects in this view Carr Creek Lake.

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
  "action": "government.usgis_u_s_census_bur_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Census Bureau

`government.usgis_u_s_census_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LRL_OPS_PublicWaterInfo"` |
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
  "action": "government.usgis_u_s_census_bur_rows.get",
  "inputs": {
    "service": "LRL_OPS_PublicWaterInfo",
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

