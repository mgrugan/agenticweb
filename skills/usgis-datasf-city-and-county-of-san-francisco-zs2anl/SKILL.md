# DataSF City and County of San Francisco

Public records and map data published by DataSF City and County of San Francisco in the United States: Boundaries, Purple Air Sensors, Winter Shelters.

- **Category:** government
- **Website:** https://services.arcgis.com/Zs2aNLFN00jrS4gG/arcgis/rest/services
- **API:** https://services.arcgis.com/Zs2aNLFN00jrS4gG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DataSF City and County of San Francisco

`government.usgis_datasf_city_an_services.list` · `GET /services` · passed 3/3 live tests, ~3586 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_datasf_city_an_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Boundaries (DataSF City and County of San Francisco)

`government.usgis_datasf_city_an_top1.get` · `GET /services/Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Supervisor Districts, Parks, Open Space, County Boundaries and SF Zip codes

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
  "action": "government.usgis_datasf_city_an_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Winter Shelters (DataSF City and County of San Francisco)

`government.usgis_datasf_city_an_top3.get` · `GET /services/Winter_Shelters/FeatureServer/0/query` · passed 3/3 live tests, ~745 ms

Winter Shelters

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
  "action": "government.usgis_datasf_city_an_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by DataSF City and County of San Franc…

`government.usgis_datasf_city_an_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~119 ms

Get rows from any data layer published by DataSF City and County of San Francisco

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Boundaries"` |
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
  "action": "government.usgis_datasf_city_an_rows.get",
  "inputs": {
    "service": "Boundaries",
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

- `/services/Purple_Air_Sensors/FeatureServer/0/query`: failed live test: site returned an error

