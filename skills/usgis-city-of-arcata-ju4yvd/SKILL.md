# City of Arcata

Public records and map data published by City of Arcata in the United States: Public Land Survey System, PG and E Transmission Lines, Watershed Areas.

- **Category:** government
- **Website:** https://services7.arcgis.com/jU4YVDLdY8n9WFKw/arcgis/rest/services
- **API:** https://services7.arcgis.com/jU4YVDLdY8n9WFKw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Arcata

`government.usgis_city_of_arcata_services.list` · `GET /services` · passed 3/3 live tests, ~444 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_arcata_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Land Survey System (City of Arcata)

`government.usgis_city_of_arcata_top1.get` · `GET /services/Public_Land_Survey_System/FeatureServer/0/query` · passed 3/3 live tests, ~163 ms

This layer represents Public Land Survey System boundaries. It supports township, range, and section-based land reference and mapping.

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
  "action": "government.usgis_city_of_arcata_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PG and E Transmission Lines (City of Arcata)

`government.usgis_city_of_arcata_top2.get` · `GET /services/PG_and_E_Transmission_Line/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

This feature service provides a transmission line layer for PG and E utility infrastructure in Arcata, California.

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
  "action": "government.usgis_city_of_arcata_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Watershed Areas (City of Arcata)

`government.usgis_city_of_arcata_top3.get` · `GET /services/Watershed/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

This feature service contains watershed boundary polygons with associated area information in acres and square miles. It supports watershed mapping, reference, and hydrologic analysis.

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
  "action": "government.usgis_city_of_arcata_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Arcata

`government.usgis_city_of_arcata_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Land_Survey_System"` |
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
  "action": "government.usgis_city_of_arcata_rows.get",
  "inputs": {
    "service": "Public_Land_Survey_System",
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

