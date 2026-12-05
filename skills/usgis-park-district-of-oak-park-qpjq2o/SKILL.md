# Park District of Oak Park

Public records and map data published by Park District of Oak Park in the United States: PublicParkTrees 09 02 2016, Park Trees in Oak Park, Illinois.

- **Category:** government
- **Website:** https://services.arcgis.com/QPJQ2OoF7CFF9UvK/arcgis/rest/services
- **API:** https://services.arcgis.com/QPJQ2OoF7CFF9UvK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Park District of Oak Park

`government.usgis_park_district_services.list` · `GET /services` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_park_district_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PublicParkTrees 09 02 2016 (Park District of Oak Park)

`government.usgis_park_district_top1.get` · `GET /services/PublicTrees_090216/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

A map of all trees within parks and adjacent parkways in Oak Park, Illinois as of September 2, 2016.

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
  "action": "government.usgis_park_district_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Park Trees in Oak Park, Illinois (Park District of Oak Park)

`government.usgis_park_district_top2.get` · `GET /services/PublicTrees_090915/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

A map of all trees within parks and adjacent parkways in Oak Park, Illinois as of September 9, 2015.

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
  "action": "government.usgis_park_district_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Park District of Oak Park

`government.usgis_park_district_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PublicTrees_090216"` |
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
  "action": "government.usgis_park_district_rows.get",
  "inputs": {
    "service": "PublicTrees_090216",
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

