# Maintained by IBTS Municipal Services Center

Public records and map data published by Maintained by IBTS Municipal Services Center in the United States: CityLimitArea, GeoPlat, Address Points.

- **Category:** government
- **Website:** https://services5.arcgis.com/wATr0UsvWt8807Pv/arcgis/rest/services
- **API:** https://services5.arcgis.com/wATr0UsvWt8807Pv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maintained by IBTS Municipal Services…

`government.usgis_maintained_by_services.list` · `GET /services` · passed 3/3 live tests, ~789 ms

List the map data services published by Maintained by IBTS Municipal Services Center

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maintained_by_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityLimitArea (Maintained by IBTS Municipal Services Center)

`government.usgis_maintained_by_top1.get` · `GET /services/CityLimitArea/FeatureServer/24/query` · passed 3/3 live tests, ~115 ms

To define the boundary of the City of Central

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
  "action": "government.usgis_maintained_by_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GeoPlat (Maintained by IBTS Municipal Services Center)

`government.usgis_maintained_by_top2.get` · `GET /services/GeoPlat/FeatureServer/5/query` · passed 3/3 live tests, ~95 ms

lots and tracts as maintained by the GIS Department of the City of Central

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
  "action": "government.usgis_maintained_by_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points (Maintained by IBTS Municipal Services Center)

`government.usgis_maintained_by_top3.get` · `GET /services/Address_Points/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

The points layer for addresses is a data set that is utilized to assign and maintain addresses within the City of Central, East Baton Rouge Parish, Greensburg...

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
  "action": "government.usgis_maintained_by_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Maintained by IBTS Municipal Servic…

`government.usgis_maintained_by_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~648 ms

Get rows from any data layer published by Maintained by IBTS Municipal Services Center

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityLimitArea"` |
| `layer` | yes | integer | `24` |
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
  "action": "government.usgis_maintained_by_rows.get",
  "inputs": {
    "service": "CityLimitArea",
    "layer": 24,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

