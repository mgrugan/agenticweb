# Cedar Park Information Services

Public records and map data published by Cedar Park Information Services in the United States: WastewaterCollectionSystem, Water Distribution System, Street Lights.

- **Category:** government
- **Website:** https://gis.cedarparktexas.gov/mapping/rest/services
- **API:** https://gis.cedarparktexas.gov/mapping/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cedar Park Information Services

`government.usgis_gis_cedarparkt_services.list` · `GET /services` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cedarparkt_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WastewaterCollectionSystem (Cedar Park Information Services)

`government.usgis_gis_cedarparkt_top1.get` · `GET /services/VIEW/WastewaterCollectionSystem/FeatureServer/1/query` · passed 3/3 live tests, ~70 ms

Cedar Park Wastewater Collection System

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
  "action": "government.usgis_gis_cedarparkt_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Distribution System (Cedar Park Information Services)

`government.usgis_gis_cedarparkt_top2.get` · `GET /services/VIEW/Water_Distribution_System/FeatureServer/1/query` · passed 3/3 live tests, ~65 ms

Cedar Park Water Distribution System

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
  "action": "government.usgis_gis_cedarparkt_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Street Lights (Cedar Park Information Services)

`government.usgis_gis_cedarparkt_top3.get` · `GET /services/VIEW/Street_Lights/FeatureServer/0/query` · passed 3/3 live tests, ~479 ms

Street Lights in the City of Cedar Park symbolized by the Maintenance Provider.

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
  "action": "government.usgis_gis_cedarparkt_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cedarparktexas.gov.

