# City of Brampton

Public records and map data published by City of Brampton in the United States: Official Plan Schedule G: Secondary Plans, Development Permit System, Brampton Business Directory.

- **Category:** government
- **Website:** https://services3.arcgis.com/rl7ACuZkiFsmDA2g/arcgis/rest/services
- **API:** https://services3.arcgis.com/rl7ACuZkiFsmDA2g/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Brampton

`government.usgis_city_of_brampt_services.list` · `GET /services` · passed 3/3 live tests, ~427 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_brampt_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Official Plan Schedule G: Secondary Plans (City of Brampton)

`government.usgis_city_of_brampt_top1.get` · `GET /services/Planning_Official_Plan/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Boundaries representing Secondary Planning Areas, related to the land use policies contained in the Brampton Official Plan, Schedule G.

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
  "action": "government.usgis_city_of_brampt_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Development Permit System (City of Brampton)

`government.usgis_city_of_brampt_top2.get` · `GET /services/Planning_Land_Use_Development/FeatureServer/5/query` · passed 3/3 live tests, ~65 ms

Development permit system applications within the City of Brampton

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
  "action": "government.usgis_city_of_brampt_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Brampton Business Directory (City of Brampton)

`government.usgis_city_of_brampt_top3.get` · `GET /services/Economic_Development/FeatureServer/0/query` · passed 3/3 live tests, ~63 ms

The Brampton Business Directory is an employer census of all brick and mortar businesses operating within the city.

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
  "action": "government.usgis_city_of_brampt_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Brampton

`government.usgis_city_of_brampt_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Planning_Official_Plan"` |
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
  "action": "government.usgis_city_of_brampt_rows.get",
  "inputs": {
    "service": "Planning_Official_Plan",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

