# gis.suffolkcountyny.gov

Public records and map data published by gis.suffolkcountyny.gov in the United States: PD Sector Polygon, Long Island Sound Groundwater Polygon.

- **Category:** government
- **Website:** https://gis.suffolkcountyny.gov/server/rest/services
- **API:** https://gis.suffolkcountyny.gov/server/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.suffolkcountyny.gov

`government.usgis_gis_suffolkcou_services.list` · `GET /services` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_suffolkcou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PD Sector Polygon (gis.suffolkcountyny.gov)

`government.usgis_gis_suffolkcou_top1.get` · `GET /services/LocalGovernmentSQLData/PDSectorPolygon/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Polygons depicting the Police Department Sectors in Suffolk County, NY.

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
  "action": "government.usgis_gis_suffolkcou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Long Island Sound Groundwater Polygon (gis.suffolkcountyny.gov)

`government.usgis_gis_suffolkcou_top2.get` · `GET /services/LocalGovernmentSQLData/LongIslandSoundGroundwaterPolygon/FeatureServer/0/query` · passed 3/3 live tests, ~792 ms

A polygon feature displaying the full boundary of the Long Island Sound Groundwater Contributing Area.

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
  "action": "government.usgis_gis_suffolkcou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.suffolkcountyny.gov.

