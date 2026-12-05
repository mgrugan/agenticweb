# City of Kerrville

Public records and map data published by City of Kerrville in the United States: Main Street District, Future Land Use 2050, Kerrville 2024 Eclipse Traffic Safety Plan.

- **Category:** government
- **Website:** https://services1.arcgis.com/Ijqs2ihddUy84otW/arcgis/rest/services
- **API:** https://services1.arcgis.com/Ijqs2ihddUy84otW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Kerrville

`government.usgis_city_of_kerrvi_services.list` · `GET /services` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_kerrvi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Main Street District (City of Kerrville)

`government.usgis_city_of_kerrvi_top1.get` · `GET /services/Main_Street_District/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

The boundary of the Main Street District for the Kerrville Main Street Program.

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
  "action": "government.usgis_city_of_kerrvi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Future Land Use 2050 (City of Kerrville)

`government.usgis_city_of_kerrvi_top2.get` · `GET /services/Future_Land_Use_2050/FeatureServer/1/query` · passed 3/3 live tests, ~87 ms

Focuses on the general use of land within the Kerrville area.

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
  "action": "government.usgis_city_of_kerrvi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Kerrville 2024 Eclipse Traffic Safety Plan (City of Kerrville)

`government.usgis_city_of_kerrvi_top3.get` · `GET /services/Kerrville_Solar_Eclipse_2024_Traffic_Plan/FeatureServer/1/query` · passed 3/3 live tests, ~92 ms

The traffic egress plan for Kerrville, TX after the 2024 solar eclipse has concluded.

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
  "action": "government.usgis_city_of_kerrvi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Kerrville

`government.usgis_city_of_kerrvi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Main_Street_District"` |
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
  "action": "government.usgis_city_of_kerrvi_rows.get",
  "inputs": {
    "service": "Main_Street_District",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

