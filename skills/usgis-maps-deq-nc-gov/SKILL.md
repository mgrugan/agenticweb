# NCDEQ Division of Mitigation Services

Public records and map data published by NCDEQ Division of Mitigation Services in the United States: DWM Landuse Restriction View (new), DMS Project Points.

- **Category:** government
- **Website:** https://maps.deq.nc.gov/arcgis/rest/services
- **API:** https://maps.deq.nc.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NCDEQ Division of Mitigation Services

`government.usgis_maps_deq_nc_services.list` · `GET /services` · passed 3/3 live tests, ~634 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_deq_nc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DWM Landuse Restriction View (new) (NCDEQ Division of Mitigation Services)

`government.usgis_maps_deq_nc_top1.get` · `GET /services/DWM/LUR_PublicView__PROD/FeatureServer/0/query` · passed 3/3 live tests, ~756 ms

Public map data service for the Division of Waste Management's Notice and Land Use Restriction layers.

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
  "action": "government.usgis_maps_deq_nc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DMS Project Points (NCDEQ Division of Mitigation Services)

`government.usgis_maps_deq_nc_top2.get` · `GET /services/DMS/DMS_Property/MapServer/0/query` · passed 3/3 live tests, ~84 ms

NC DEQ Division of Mitigation Services project point feature layer. This feature service is updated quarterly.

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
  "action": "government.usgis_maps_deq_nc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.deq.nc.gov.

