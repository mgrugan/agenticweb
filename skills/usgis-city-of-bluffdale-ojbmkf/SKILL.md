# City of Bluffdale

Public records and map data published by City of Bluffdale in the United States: Zoning, Jordan River and Canals, Recorded Subdivisions.

- **Category:** government
- **Website:** https://services3.arcgis.com/ojBMkFlpg5ujUNtB/arcgis/rest/services
- **API:** https://services3.arcgis.com/ojBMkFlpg5ujUNtB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Bluffdale

`government.usgis_city_of_bluffd_services.list` · `GET /services` · passed 3/3 live tests, ~153 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_bluffd_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning (City of Bluffdale)

`government.usgis_city_of_bluffd_top1.get` · `GET /services/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Zoning district boundaries and descriptions for the City of Bluffdale, Utah. Service also contains neighborhood boundaries.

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
  "action": "government.usgis_city_of_bluffd_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Jordan River and Canals (City of Bluffdale)

`government.usgis_city_of_bluffd_top2.get` · `GET /services/River_Canals/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Jordan River and Canals within Bluffdale, Utah.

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
  "action": "government.usgis_city_of_bluffd_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Recorded Subdivisions (City of Bluffdale)

`government.usgis_city_of_bluffd_top3.get` · `GET /services/Subdivisions/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

Subdivisions of Bluffdale, Utah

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
  "action": "government.usgis_city_of_bluffd_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Bluffdale

`government.usgis_city_of_bluffd_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning"` |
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
  "action": "government.usgis_city_of_bluffd_rows.get",
  "inputs": {
    "service": "Zoning",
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

