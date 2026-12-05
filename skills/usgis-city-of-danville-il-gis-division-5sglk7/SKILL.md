# City of Danville IL GIS Division

Public records and map data published by City of Danville IL GIS Division in the United States: Master Address File, City Limit, Building Footprints.

- **Category:** government
- **Website:** https://services1.arcgis.com/5SgLK7rhBciydlkM/arcgis/rest/services
- **API:** https://services1.arcgis.com/5SgLK7rhBciydlkM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Danville IL GIS Division

`government.usgis_city_of_danvil_services.list` · `GET /services` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_danvil_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Master Address File (City of Danville IL GIS Division)

`government.usgis_city_of_danvil_top1.get` · `GET /services/Master_Address_File/FeatureServer/1/query` · passed 3/3 live tests, ~114 ms

Authoritative single source of truth for all valid situs addresses, site structures, and spatial locations within Danville, Illinois, and its extrajurisdictional planning boundaries.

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
  "action": "government.usgis_city_of_danvil_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limit (City of Danville IL GIS Division)

`government.usgis_city_of_danvil_top2.get` · `GET /services/City_Limit/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Official corporate municipal boundary representing the city limits of Danville, Illinois, establishing legal jurisdiction, taxing authority, and public service delivery zones.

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
  "action": "government.usgis_city_of_danvil_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Building Footprints (City of Danville IL GIS Division)

`government.usgis_city_of_danvil_top3.get` · `GET /services/Building_Footprints/FeatureServer/1/query` · passed 3/3 live tests, ~95 ms

Authoritative structural building footprint polygon layer containing comprehensive planimetric boundaries, relative classifications, and spatial dimensions for all mapped physical structures within the City of Danville, IL.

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
  "action": "government.usgis_city_of_danvil_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Danville IL GIS Division

`government.usgis_city_of_danvil_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Master_Address_File"` |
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
  "action": "government.usgis_city_of_danvil_rows.get",
  "inputs": {
    "service": "Master_Address_File",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

