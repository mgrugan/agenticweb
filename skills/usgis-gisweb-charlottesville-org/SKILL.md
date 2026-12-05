# Charlottesville Police Department

Public records and map data published by Charlottesville Police Department in the United States: Crime Data, Green Infrastructure (City Garden Point).

- **Category:** government
- **Website:** https://gisweb.charlottesville.org/arcgis/rest/services
- **API:** https://gisweb.charlottesville.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Charlottesville Police Department

`government.usgis_gisweb_charlot_services.list` · `GET /services` · passed 3/3 live tests, ~61 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisweb_charlot_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Green Infrastructure (City Garden Point) (Charlottesville Police Department)

`government.usgis_gisweb_charlot_top2.get` · `GET /services/OpenData_1/MapServer/1/query` · passed 3/3 live tests, ~74 ms

Locations of community gardens and related green infrastructure features within the City of Charlottesville.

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
  "action": "government.usgis_gisweb_charlot_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisweb.charlottesville.org.

## Not used

- `/services/OpenData_2/MapServer/0/query`: failed live test: site returned an error

