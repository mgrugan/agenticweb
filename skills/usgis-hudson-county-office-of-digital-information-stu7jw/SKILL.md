# Hudson County - Office of Digital Information

Public records and map data published by Hudson County - Office of Digital Information in the United States: Lincoln Park Amenities, Hudson County Tourism Story Map, Washington Park WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/Stu7jwuXrnM0myT0/arcgis/rest/services
- **API:** https://services3.arcgis.com/Stu7jwuXrnM0myT0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Hudson County - Office of Digital Inf…

`government.usgis_hudson_county_services.list` · `GET /services` · passed 3/3 live tests, ~231 ms

List the map data services published by Hudson County - Office of Digital Information

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_hudson_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lincoln Park Amenities (Hudson County - Office of Digital Information)

`government.usgis_hudson_county_top1.get` · `GET /services/Lincoln_Park_Amenities/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Amenities found throughout Lincoln Park.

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
  "action": "government.usgis_hudson_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hudson County Tourism Story Map (Hudson County - Office of Digital Information)

`government.usgis_hudson_county_top2.get` · `GET /services/Hudson_County_Tourism_Story_Map/FeatureServer/104/query` · passed 3/3 live tests, ~102 ms

Hudson County Tourism Story Map, published by Hudson County - Office of Digital Information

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
  "action": "government.usgis_hudson_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Washington Park WFL1 (Hudson County - Office of Digital Information)

`government.usgis_hudson_county_top3.get` · `GET /services/Washington_Park_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Washington Park is one of the many county parks within Hudson County, and is located in Union City and hugs the edge of the Jersey City Heights Area.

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
  "action": "government.usgis_hudson_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Hudson County - Office of Digital I…

`government.usgis_hudson_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~20 ms

Get rows from any data layer published by Hudson County - Office of Digital Information

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Lincoln_Park_Amenities"` |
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
  "action": "government.usgis_hudson_county_rows.get",
  "inputs": {
    "service": "Lincoln_Park_Amenities",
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

