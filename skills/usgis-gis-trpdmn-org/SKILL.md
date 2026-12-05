# Three Rivers Parks

Public records and map data published by Three Rivers Parks in the United States: Trail Centerlines - Open Data, Park Boundaries - Open Data, CountiesMinnesota Public Viewing.

- **Category:** government
- **Website:** https://gis.trpdmn.org/traditional/rest/services
- **API:** https://gis.trpdmn.org/traditional/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Three Rivers Parks

`government.usgis_gis_trpdmn_services.list` · `GET /services` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_trpdmn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Trail Centerlines - Open Data (Three Rivers Parks)

`government.usgis_gis_trpdmn_top1.get` · `GET /services/TrailCenterlines_Public_Viewing/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

This data represents Three River Park District's network of park trails, regional trails, and connecting state trails for Open Data.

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
  "action": "government.usgis_gis_trpdmn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Park Boundaries - Open Data (Three Rivers Parks)

`government.usgis_gis_trpdmn_top2.get` · `GET /services/Park_Bndry_Public/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Threse boundaries represent parks that the Three Rivers Park District maintains and wants shown as open for recreational activities. This dataset is open to the public.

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
  "action": "government.usgis_gis_trpdmn_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CountiesMinnesota Public Viewing (Three Rivers Parks)

`government.usgis_gis_trpdmn_top3.get` · `GET /services/CountiesMinnesota_Public_Viewing/FeatureServer/0/query` · passed 3/3 live tests, ~349 ms

Counties in metro and Counties in Minnesota. Thirdparty data. Updated quarterly from Geospatial commons.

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
  "action": "government.usgis_gis_trpdmn_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Three Rivers Parks

`government.usgis_gis_trpdmn_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~64 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TrailCenterlines_Public_Viewing"` |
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
  "action": "government.usgis_gis_trpdmn_rows.get",
  "inputs": {
    "service": "TrailCenterlines_Public_Viewing",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.trpdmn.org.

