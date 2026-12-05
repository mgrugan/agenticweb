# gis.cityofames.org

Public records and map data published by gis.cityofames.org in the United States: Recycling Pickup Days, EV Charging Station LYR2.

- **Category:** government
- **Website:** https://gis.cityofames.org/arcgis/rest/services
- **API:** https://gis.cityofames.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.cityofames.org

`government.usgis_gis_cityofames_services.list` · `GET /services` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cityofames_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Recycling Pickup Days (gis.cityofames.org)

`government.usgis_gis_cityofames_top1.get` · `GET /services/ames_basemap_ALL_read_only_V2/MapServer/218/query` · passed 3/3 live tests, ~85 ms

Recycling Pickup Days, published by gis.cityofames.org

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
  "action": "government.usgis_gis_cityofames_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EV Charging Station LYR2 (gis.cityofames.org)

`government.usgis_gis_cityofames_top2.get` · `GET /services/Electric_Secure/Electric_MapService_PowerElad/MapServer/0/query` · passed 3/3 live tests, ~64 ms

EV Charging Station LYR2, published by gis.cityofames.org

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
  "action": "government.usgis_gis_cityofames_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cityofames.org.

