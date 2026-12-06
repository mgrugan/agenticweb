# gis.dauphincounty.org

Public records and map data published by gis.dauphincounty.org in the United States: DC Parcels, MDJLocator.

- **Category:** government
- **Website:** https://gis.dauphincounty.org/arcgis/rest/services
- **API:** https://gis.dauphincounty.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.dauphincounty.org

`government.usgis_gis_dauphincou_services.list` · `GET /services` · passed 3/3 live tests, ~473 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dauphincou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DC Parcels (gis.dauphincounty.org)

`government.usgis_gis_dauphincou_top1.get` · `GET /services/Parcels/MapServer/0/query` · passed 3/3 live tests, ~3448 ms

Tax Parcels in Dauphin County PA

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
  "action": "government.usgis_gis_dauphincou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDJLocator (gis.dauphincounty.org)

`government.usgis_gis_dauphincou_top2.get` · `GET /services/Courts/MDJLocator/FeatureServer/0/query` · passed 3/3 live tests, ~196 ms

Locations of Magisterial District Judges in Dauphin County, PA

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
  "action": "government.usgis_gis_dauphincou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dauphincounty.org.

