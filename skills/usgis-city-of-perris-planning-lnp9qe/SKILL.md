# City of Perris Planning.

Public records and map data published by City of Perris Planning. in the United States: Zoning, Storm Water RCFC Line Facilities, Parks.

- **Category:** government
- **Website:** https://services7.arcgis.com/LNp9QekVQ7pNnS4Q/arcgis/rest/services
- **API:** https://services7.arcgis.com/LNp9QekVQ7pNnS4Q/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Perris Planning

`government.usgis_city_of_perris_services.list` · `GET /services` · passed 3/3 live tests, ~258 ms

List the map data services published by City of Perris Planning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_perris_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning (City of Perris Planning.)

`government.usgis_city_of_perris_top1.get` · `GET /services/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

City of Perris Zoning layer. Consult the Planning department with any questsions. https://www.cityofperris.org/departments/development-services/planning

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
  "action": "government.usgis_city_of_perris_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Storm Water RCFC Line Facilities (City of Perris Planning.)

`government.usgis_city_of_perris_top2.get` · `GET /services/Riverside_County_Flood_Control_Storm_Drain_Lines/FeatureServer/161/query` · passed 3/3 live tests, ~108 ms

Riverside County Flood Control Storm Drain Lines (RCFC)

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
  "action": "government.usgis_city_of_perris_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parks (City of Perris Planning.)

`government.usgis_city_of_perris_top3.get` · `GET /services/Parks/FeatureServer/5/query` · passed 3/3 live tests, ~95 ms

City of Perris Parks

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
  "action": "government.usgis_city_of_perris_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Perris Planning

`government.usgis_city_of_perris_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by City of Perris Planning.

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
  "action": "government.usgis_city_of_perris_rows.get",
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

Crawled 0 page(s) on https://services7.arcgis.com.

