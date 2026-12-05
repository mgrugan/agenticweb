# Mariposa County GIS

Public records and map data published by Mariposa County GIS in the United States: Yosemite National Park Boundary, Mariposa County Road Closures PUBLIC3, YNP Entrances.

- **Category:** government
- **Website:** https://services2.arcgis.com/wEula7SYiezXcdRv/arcgis/rest/services
- **API:** https://services2.arcgis.com/wEula7SYiezXcdRv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mariposa County GIS

`government.usgis_mariposa_count_services.list` · `GET /services` · passed 3/3 live tests, ~1484 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mariposa_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Yosemite National Park Boundary (Mariposa County GIS)

`government.usgis_mariposa_count_top1.get` · `GET /services/YNP/FeatureServer/0/query` · passed 3/3 live tests, ~47 ms

Yosemite National Park Boundary (edited).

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
  "action": "government.usgis_mariposa_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mariposa County Road Closures PUBLIC3 (Mariposa County GIS)

`government.usgis_mariposa_count_top2.get` · `GET /services/Mariposa_County_Road_Closures_PUBLIC3/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Mariposa County Road Closures - PUBLIC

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
  "action": "government.usgis_mariposa_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mariposa County GIS

`government.usgis_mariposa_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"YNP"` |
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
  "action": "government.usgis_mariposa_count_rows.get",
  "inputs": {
    "service": "YNP",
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

## Not used

- `/services/YNP_Entrances/FeatureServer/0/query`: failed live test: site returned an error

