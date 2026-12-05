# City of Simi Valley

Public records and map data published by City of Simi Valley in the United States: Administrative Boundaries, Fiscal Year 2025-26 Capital Improvement Program – New Funding Request.

- **Category:** government
- **Website:** https://services2.arcgis.com/veo8Y0Humcq1N811/arcgis/rest/services
- **API:** https://services2.arcgis.com/veo8Y0Humcq1N811/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Simi Valley

`government.usgis_city_of_simi_v_services.list` · `GET /services` · passed 3/3 live tests, ~278 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_simi_v_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Administrative Boundaries (City of Simi Valley)

`government.usgis_city_of_simi_v_top1.get` · `GET /services/Administrative_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

City of Simi Valley Administrative Boundaries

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
  "action": "government.usgis_city_of_simi_v_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fiscal Year 2025-26 Capital Improvement Program – New Funding Request (City o…

`government.usgis_city_of_simi_v_top2.get` · `GET /services/Capital_Projects_FY25_26/FeatureServer/8/query` · passed 3/3 live tests, ~139 ms

Fiscal Year 2025-26 Capital Improvement Program – New Funding Request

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
  "action": "government.usgis_city_of_simi_v_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Simi Valley

`government.usgis_city_of_simi_v_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Administrative_Boundaries"` |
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
  "action": "government.usgis_city_of_simi_v_rows.get",
  "inputs": {
    "service": "Administrative_Boundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

