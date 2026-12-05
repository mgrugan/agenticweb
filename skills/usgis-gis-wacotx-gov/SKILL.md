# City of Waco GIS

Public records and map data published by City of Waco GIS in the United States: PublicMap Utilities archive, PublicMap Boundary, PublicMap Transportation.

- **Category:** government
- **Website:** https://gis.wacotx.gov/server/rest/services
- **API:** https://gis.wacotx.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Waco GIS

`government.usgis_gis_wacotx_services.list` · `GET /services` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_wacotx_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PublicMap Utilities archive (City of Waco GIS)

`government.usgis_gis_wacotx_top1.get` · `GET /services/PublicMap/Enterprise_Utilities/FeatureServer/1/query` · passed 3/3 live tests, ~892 ms

Provides publicly accessible utility and infrastructure reference data for the City of Waco, including water, sewer, and stormwater systems. Designed to support public mapping applications and provide general awareness of municipal utility infrastructure.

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
  "action": "government.usgis_gis_wacotx_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PublicMap Boundary (City of Waco GIS)

`government.usgis_gis_wacotx_top2.get` · `GET /services/PublicMap/PublicMap_Boundary/FeatureServer/1/query` · passed 3/3 live tests, ~93 ms

Provides publicly accessible jurisdictional and administrative boundary data for the City of Waco and surrounding areas. Designed to support public map applications, civic awareness, and geographic reference for municipal services and districts.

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
  "action": "government.usgis_gis_wacotx_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PublicMap Transportation (City of Waco GIS)

`government.usgis_gis_wacotx_top3.get` · `GET /services/PublicMap/PublicMap_Transportation/FeatureServer/1/query` · passed 3/3 live tests, ~170 ms

Provides publicly accessible transportation reference data including streets, road classifications, highways, railroads, and related transportation infrastructure. Designed to support public map applications, navigation reference, and community geographic awareness.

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
  "action": "government.usgis_gis_wacotx_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.wacotx.gov.

