# City of Fairfield Police

Public records and map data published by City of Fairfield Police in the United States: Fire Hydrants, Fairfield City Council Districts, Basemap Parcels.

- **Category:** government
- **Website:** https://services1.arcgis.com/A14KNJpxNyBTu19J/arcgis/rest/services
- **API:** https://services1.arcgis.com/A14KNJpxNyBTu19J/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Fairfield Police

`government.usgis_city_of_fairfi_services.list` · `GET /services` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_fairfi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fire Hydrants (City of Fairfield Police)

`government.usgis_city_of_fairfi_top1.get` · `GET /services/Fire_Hydrants/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Fire hydrant layer for City of Fairfield, CA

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
  "action": "government.usgis_city_of_fairfi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fairfield City Council Districts (City of Fairfield Police)

`government.usgis_city_of_fairfi_top2.get` · `GET /services/Fairfield_City_Council_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~197 ms

Fairfield City Council boundaries as approved in 2022. Boundaries are created and maintained for election purposes.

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
  "action": "government.usgis_city_of_fairfi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Basemap Parcels (City of Fairfield Police)

`government.usgis_city_of_fairfi_top3.get` · `GET /services/Basemap_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

Basemap Parcels of City of Fairfield, CA. Last Updated: 01312025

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
  "action": "government.usgis_city_of_fairfi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Fairfield Police

`government.usgis_city_of_fairfi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Fire_Hydrants"` |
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
  "action": "government.usgis_city_of_fairfi_rows.get",
  "inputs": {
    "service": "Fire_Hydrants",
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

