# City of Dubuque Water Distribution Division.

Public records and map data published by City of Dubuque Water Distribution Division. in the United States: Interactive Park Map WFL1, Dubuque County Watersheds MS4 view, Claim Your Cart!.

- **Category:** government
- **Website:** https://services.arcgis.com/527lum9o4TRWxIoH/arcgis/rest/services
- **API:** https://services.arcgis.com/527lum9o4TRWxIoH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Dubuque Water Distribution Di…

`government.usgis_city_of_dubuqu_services.list` · `GET /services` · passed 3/3 live tests, ~778 ms

List the map data services published by City of Dubuque Water Distribution Division.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_dubuqu_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Interactive Park Map WFL1 (City of Dubuque Water Distribution Division.)

`government.usgis_city_of_dubuqu_top1.get` · `GET /services/Interactive_Park_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~203 ms

A map showing locations of parks, rails, and park amenities for the City of Dubuque.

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
  "action": "government.usgis_city_of_dubuqu_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Dubuque County Watersheds MS4 view (City of Dubuque Water Distribution Divisi…

`government.usgis_city_of_dubuqu_top2.get` · `GET /services/Dubuque_County_Watersheds_MS4_view/FeatureServer/0/query` · passed 3/3 live tests, ~234 ms

Read Only Version of Parent Map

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
  "action": "government.usgis_city_of_dubuqu_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Dubuque Water Distribution …

`government.usgis_city_of_dubuqu_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~129 ms

Get rows from any data layer published by City of Dubuque Water Distribution Division.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Interactive_Park_Map_WFL1"` |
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
  "action": "government.usgis_city_of_dubuqu_rows.get",
  "inputs": {
    "service": "Interactive_Park_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/survey123_44cad1d6b17644bf8c93c61ddfa5e1ec/FeatureServer/0/query`: failed live test: site returned an error

