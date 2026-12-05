# maps.cityofrochester.gov

Public records and map data published by maps.cityofrochester.gov in the United States: RPD - Part I Crime 30 Days, RPD Reorg City Beats Query2 -- NOT SHARED TO PORTAL.

- **Category:** government
- **Website:** https://maps.cityofrochester.gov/arcgis/rest/services
- **API:** https://maps.cityofrochester.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.cityofrochester.gov

`government.usgis_maps_cityofroc_services.list` · `GET /services` · passed 3/3 live tests, ~56 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_cityofroc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RPD - Part I Crime 30 Days (maps.cityofrochester.gov)

`government.usgis_maps_cityofroc_top1.get` · `GET /services/RPD/RPD_Part_I_Crime/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Part I crime from the last 28 days as recorded by the Rochester, NY Police Department.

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
  "action": "government.usgis_maps_cityofroc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RPD Reorg City Beats Query2 -- NOT SHARED TO PORTAL (maps.cityofrochester.gov)

`government.usgis_maps_cityofroc_top2.get` · `GET /services/RPD/RPD_Reorg/MapServer/0/query` · passed 3/3 live tests, ~94 ms

RPD Reorg City Beats Query2 -- NOT SHARED TO PORTAL, published by maps.cityofrochester.gov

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
  "action": "government.usgis_maps_cityofroc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.cityofrochester.gov.

