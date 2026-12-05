# City of San Buenaventura

Public records and map data published by City of San Buenaventura in the United States: EOC Evacuation Areas Facilities, OpenData Base CommunityCouncil, Local Bridges.

- **Category:** government
- **Website:** https://services.arcgis.com/dBVj4EXO3IdRPOqb/arcgis/rest/services
- **API:** https://services.arcgis.com/dBVj4EXO3IdRPOqb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of San Buenaventura

`government.usgis_city_of_san_bu_services.list` · `GET /services` · passed 3/3 live tests, ~501 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_san_bu_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EOC Evacuation Areas Facilities (City of San Buenaventura)

`government.usgis_city_of_san_bu_top1.get` · `GET /services/EOC_Evacuation_Areas_Facilities/FeatureServer/1/query` · passed 3/3 live tests, ~119 ms

evac areas, evac roads, shelters, and assembly points as of 20240515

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
  "action": "government.usgis_city_of_san_bu_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OpenData Base CommunityCouncil (City of San Buenaventura)

`government.usgis_city_of_san_bu_top2.get` · `GET /services/OpenData_Base_CommunityCouncil/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

This layer is the community council areas in the City of Ventura, CA.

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
  "action": "government.usgis_city_of_san_bu_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Local Bridges (City of San Buenaventura)

`government.usgis_city_of_san_bu_top3.get` · `GET /services/local_bridges/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

GP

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
  "action": "government.usgis_city_of_san_bu_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of San Buenaventura

`government.usgis_city_of_san_bu_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EOC_Evacuation_Areas_Facilities"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_city_of_san_bu_rows.get",
  "inputs": {
    "service": "EOC_Evacuation_Areas_Facilities",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

