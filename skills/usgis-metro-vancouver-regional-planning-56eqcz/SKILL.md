# Metro Vancouver - Regional Planning

Public records and map data published by Metro Vancouver - Regional Planning in the United States: Sensitive Ecosystem Inventory for Metro Vancouver 2020, Administrative Boundaries, Landuse 2016 - Code Description.

- **Category:** government
- **Website:** https://services6.arcgis.com/56eqCzQ5SZhBaDST/arcgis/rest/services
- **API:** https://services6.arcgis.com/56eqCzQ5SZhBaDST/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Metro Vancouver - Regional Planning

`government.usgis_metro_vancouve_services.list` · `GET /services` · passed 3/3 live tests, ~197 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_metro_vancouve_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sensitive Ecosystem Inventory for Metro Vancouver 2020 (Metro Vancouver - Reg…

`government.usgis_metro_vancouve_top1.get` · `GET /services/Sensitive_Ecosystem_Inventory_for_Metro_Vancouver__2020_/FeatureServer/2/query` · passed 3/3 live tests, ~90 ms

Provides the location and attributes for sensitive and important modified ecosystems throughout Metro Vancouver. Published Date: Friday, September 1, 2023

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
  "action": "government.usgis_metro_vancouve_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Administrative Boundaries (Metro Vancouver - Regional Planning)

`government.usgis_metro_vancouve_top2.get` · `GET /services/Administrative_Boundaries/FeatureServer/10/query` · passed 3/3 live tests, ~64 ms

Metro Vancouver Regional District municipal boundaries. The boundaries have been modified to the 'Letters Patent' supplied by the Ministry of Municipal Affairs. Metro Vancouver is comprised of 22 member municipalities, 1 electoral area, and one treaty First Nation. The administrative boundaries deli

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
  "action": "government.usgis_metro_vancouve_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Landuse 2016 - Code Description (Metro Vancouver - Regional Planning)

`government.usgis_metro_vancouve_top3.get` · `GET /services/Landuse_2016___Code_Description_No_Outlines/FeatureServer/1/query` · passed 3/3 live tests, ~98 ms

Metro Vancouver’s 2016 Generalized Land Use map was compiled using a consistent interpretation of all available information. Every effort was made to depict land use activities accurately and consistently across all of the region’s municipalities. Land use classifications were assigned at the munici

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
  "action": "government.usgis_metro_vancouve_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Metro Vancouver - Regional Planning

`government.usgis_metro_vancouve_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~21 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Sensitive_Ecosystem_Inventory_for_Metro_Vancouver__2020_"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_metro_vancouve_rows.get",
  "inputs": {
    "service": "Sensitive_Ecosystem_Inventory_for_Metro_Vancouver__2020_",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

