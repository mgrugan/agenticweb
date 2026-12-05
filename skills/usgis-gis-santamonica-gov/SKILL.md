# gis.santamonica.gov

Public records and map data published by gis.santamonica.gov in the United States: Storm Drain Network, Public Places, Neighborhood Organizations.

- **Category:** government
- **Website:** https://gis.santamonica.gov/server/rest/services
- **API:** https://gis.santamonica.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.santamonica.gov

`government.usgis_gis_santamonic_services.list` · `GET /services` · passed 3/3 live tests, ~777 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_santamonic_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Storm Drain Network (gis.santamonica.gov)

`government.usgis_gis_santamonic_top1.get` · `GET /services/Storm_Drain_Network_2023/FeatureServer/18/query` · passed 3/3 live tests, ~87 ms

Storm Drain Network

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
  "action": "government.usgis_gis_santamonic_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Places (gis.santamonica.gov)

`government.usgis_gis_santamonic_top2.get` · `GET /services/Public_Places/FeatureServer/0/query` · passed 3/3 live tests, ~1130 ms

Public places in Santa Monica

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
  "action": "government.usgis_gis_santamonic_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Neighborhood Organizations (gis.santamonica.gov)

`government.usgis_gis_santamonic_top3.get` · `GET /services/Neighborhood_Organizations/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Neighborhood organization boundaries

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
  "action": "government.usgis_gis_santamonic_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.santamonica.gov

`government.usgis_gis_santamonic_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~557 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Storm_Drain_Network_2023"` |
| `layer` | yes | integer | `18` |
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
  "action": "government.usgis_gis_santamonic_rows.get",
  "inputs": {
    "service": "Storm_Drain_Network_2023",
    "layer": 18,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.santamonica.gov.

