# Carson City

Public records and map data published by Carson City in the United States: covidtbl, ADA Project Locations WFL1, Carson City Boundaries and Districts.

- **Category:** government
- **Website:** https://services5.arcgis.com/C0ejqMIMxJZHALms/arcgis/rest/services
- **API:** https://services5.arcgis.com/C0ejqMIMxJZHALms/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Carson City

`government.usgis_carson_city_c0_services.list` · `GET /services` · passed 3/3 live tests, ~332 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_carson_city_c0_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Covidtbl (Carson City)

`government.usgis_carson_city_c0_top1.get` · `GET /services/covidtbl/FeatureServer/0/query` · passed 3/3 live tests, ~183 ms

covidtbl, published by Carson City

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
  "action": "government.usgis_carson_city_c0_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ADA Project Locations WFL1 (Carson City)

`government.usgis_carson_city_c0_top2.get` · `GET /services/ADA_Project_Locations_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

ADA Project Locations WFL1, published by Carson City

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
  "action": "government.usgis_carson_city_c0_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Carson City Boundaries and Districts (Carson City)

`government.usgis_carson_city_c0_top3.get` · `GET /services/Carson_City_Boundaries_and_Districts/FeatureServer/1/query` · passed 3/3 live tests, ~99 ms

Boundaries and districts in Carson City, Nevada.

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
  "action": "government.usgis_carson_city_c0_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Carson City

`government.usgis_carson_city_c0_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"covidtbl"` |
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
  "action": "government.usgis_carson_city_c0_rows.get",
  "inputs": {
    "service": "covidtbl",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

