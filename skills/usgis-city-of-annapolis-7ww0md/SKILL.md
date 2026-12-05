# City of Annapolis

Public records and map data published by City of Annapolis in the United States: Energov View Services, Energov services, Annapolis Historic District.

- **Category:** government
- **Website:** https://services.arcgis.com/7ww0md22RA7aTw3W/arcgis/rest/services
- **API:** https://services.arcgis.com/7ww0md22RA7aTw3W/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Annapolis

`government.usgis_city_of_annapo_services.list` · `GET /services` · passed 3/3 live tests, ~640 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_annapo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Energov View Services (City of Annapolis)

`government.usgis_city_of_annapo_top1.get` · `GET /services/Energov_services_view/FeatureServer/0/query` · passed 3/3 live tests, ~198 ms

Energov Services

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
  "action": "government.usgis_city_of_annapo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Energov services (City of Annapolis)

`government.usgis_city_of_annapo_top2.get` · `GET /services/Energov_services/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Energov and some open data layers.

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
  "action": "government.usgis_city_of_annapo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Annapolis

`government.usgis_city_of_annapo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~136 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Energov_services_view"` |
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
  "action": "government.usgis_city_of_annapo_rows.get",
  "inputs": {
    "service": "Energov_services_view",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Annapolis_Historic_District/FeatureServer/0/query`: failed live test: site returned an error

