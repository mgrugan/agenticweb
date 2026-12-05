# El Paso County/Colorado Springs Utilities

Public records and map data published by El Paso County/Colorado Springs Utilities in the United States: STR10012020 WebMap WFL1, Zoning 08292022 WFL1, Restaurants.

- **Category:** government
- **Website:** https://services6.arcgis.com/JvLU4FaQtqrjGWfU/arcgis/rest/services
- **API:** https://services6.arcgis.com/JvLU4FaQtqrjGWfU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by El Paso County/Colorado Springs Utili…

`government.usgis_el_paso_county_services.list` · `GET /services` · passed 3/3 live tests, ~232 ms

List the map data services published by El Paso County/Colorado Springs Utilities

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_el_paso_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### STR10012020 WebMap WFL1 (El Paso County/Colorado Springs Utilities)

`government.usgis_el_paso_county_top1.get` · `GET /services/STR10012020_WebMap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

This web map depicts the current legal short-term rental operations within the City of Manitou Springs, Colorado as of October 1, 2020.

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
  "action": "government.usgis_el_paso_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning 08292022 WFL1 (El Paso County/Colorado Springs Utilities)

`government.usgis_el_paso_county_top2.get` · `GET /services/Zoning_08292022_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Zoning Map for the City of Manitou Springs, Colorado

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
  "action": "government.usgis_el_paso_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Restaurants (El Paso County/Colorado Springs Utilities)

`government.usgis_el_paso_county_top3.get` · `GET /services/CityRestaurants2020/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

Restaurants of Manitou Springs to include City of Commerce selection and hours / availability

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
  "action": "government.usgis_el_paso_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by El Paso County/Colorado Springs Uti…

`government.usgis_el_paso_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by El Paso County/Colorado Springs Utilities

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"STR10012020_WebMap_WFL1"` |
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
  "action": "government.usgis_el_paso_county_rows.get",
  "inputs": {
    "service": "STR10012020_WebMap_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

