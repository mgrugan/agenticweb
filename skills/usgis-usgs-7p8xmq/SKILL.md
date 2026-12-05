# USGS

Public records and map data published by USGS in the United States: Annual Midwest Crane Count Sites, AWB Whooping Crane migration corridor, WiscWetlands fs.

- **Category:** government
- **Website:** https://services2.arcgis.com/7p8XMQ9sy7kJZN4K/arcgis/rest/services
- **API:** https://services2.arcgis.com/7p8XMQ9sy7kJZN4K/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USGS

`government.usgis_usgs_7p8xmq_services.list` · `GET /services` · passed 3/3 live tests, ~510 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usgs_7p8xmq_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Annual Midwest Crane Count Sites (USGS)

`government.usgis_usgs_7p8xmq_top1.get` · `GET /services/Crancount_UpperMW/FeatureServer/0/query` · passed 3/3 live tests, ~227 ms

Polygon layer of survey sites for the Annual Midwest Crane Count, a volunteer monitoring effort coordinated by ICF across seven upper Midwest states. Includes both active and historical sites.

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
  "action": "government.usgis_usgs_7p8xmq_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WiscWetlands fs (USGS)

`government.usgis_usgs_7p8xmq_top3.get` · `GET /services/WiscWetlands_fs/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

Wisconsin wetlands feature service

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
  "action": "government.usgis_usgs_7p8xmq_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USGS

`government.usgis_usgs_7p8xmq_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Crancount_UpperMW"` |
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
  "action": "government.usgis_usgs_7p8xmq_rows.get",
  "inputs": {
    "service": "Crancount_UpperMW",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Map_of_whooping_crane_migration_corridor/FeatureServer/0/query`: failed live test: site returned an error

