# Kansas Water Office

Public records and map data published by Kansas Water Office in the United States: SaltCreekAlternatives Locations, 221660 SDDOT US85 Corridor Planning Study, Rawhide Creek WFPO WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/4dl7jrrbOhlGTdJq/arcgis/rest/services
- **API:** https://services1.arcgis.com/4dl7jrrbOhlGTdJq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kansas Water Office

`government.usgis_kansas_water_o_services.list` · `GET /services` · passed 3/3 live tests, ~310 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kansas_water_o_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SaltCreekAlternatives Locations (Kansas Water Office)

`government.usgis_kansas_water_o_top1.get` · `GET /services/SaltCreekAlternatives_Locations/FeatureServer/0/query` · passed 3/3 live tests, ~200 ms

SaltCreekAlternatives Locations, published by Kansas Water Office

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
  "action": "government.usgis_kansas_water_o_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 221660 SDDOT US85 Corridor Planning Study (Kansas Water Office)

`government.usgis_kansas_water_o_top2.get` · `GET /services/221660_SDDOT_US85_Corridor_Planning_Study/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

221660 SDDOT US85 Corridor Planning Study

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
  "action": "government.usgis_kansas_water_o_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rawhide Creek WFPO WFL1 (Kansas Water Office)

`government.usgis_kansas_water_o_top3.get` · `GET /services/Rawhide_Creek_WFPO_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~163 ms

Rawhide Creek WFPO layers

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
  "action": "government.usgis_kansas_water_o_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Kansas Water Office

`government.usgis_kansas_water_o_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~94 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SaltCreekAlternatives_Locations"` |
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
  "action": "government.usgis_kansas_water_o_rows.get",
  "inputs": {
    "service": "SaltCreekAlternatives_Locations",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

