# City of Portland and South Portland

Public records and map data published by City of Portland and South Portland in the United States: City of Portland Zoning Map Updated January 21 2025 WFL1, Appendix 2026 07 09 WFL1, City of Portland and South Portland Shoreline Assessment.

- **Category:** government
- **Website:** https://services1.arcgis.com/Z84SVYy1QoXoOXkk/arcgis/rest/services
- **API:** https://services1.arcgis.com/Z84SVYy1QoXoOXkk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Portland and South Portland

`government.usgis_city_of_portla_services.list` · `GET /services` · passed 3/3 live tests, ~233 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_portla_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Portland Zoning Map Updated January 21 2025 WFL1 (City of Portland an…

`government.usgis_city_of_portla_top1.get` · `GET /services/City_of_Portland_Zoning_Map__Updated_January_21__2025__WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

City of Portland Zoning Map as amended on May 19, 2025.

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
  "action": "government.usgis_city_of_portla_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Appendix 2026 07 09 WFL1 (City of Portland and South Portland)

`government.usgis_city_of_portla_top2.get` · `GET /services/Appendix_2026_07_09_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~74 ms

Appendix layers for Portland's Plan 2040 (as of July 9, 2026)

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
  "action": "government.usgis_city_of_portla_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City of Portland and South Portland Shoreline Assessment (City of Portland an…

`government.usgis_city_of_portla_top3.get` · `GET /services/City_of_Portland_and_South_Portland_Shoreline_Assessment/FeatureServer/3/query` · passed 3/3 live tests, ~786 ms

A complete shoreline assessment inventory will be conducted for both Portland and South Portland, including the islands, to classify shoreline types, conditions, and infrastructure.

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
  "action": "government.usgis_city_of_portla_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Portland and South Portland

`government.usgis_city_of_portla_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_of_Portland_Zoning_Map__Updated_January_21__2025__WFL1"` |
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
  "action": "government.usgis_city_of_portla_rows.get",
  "inputs": {
    "service": "City_of_Portland_Zoning_Map__Updated_January_21__2025__WFL1",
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

