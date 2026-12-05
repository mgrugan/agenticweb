# City of Salina

Public records and map data published by City of Salina in the United States: Facilities, Meter Pits Feature Layer, AddressPoints LAMA.

- **Category:** government
- **Website:** https://services.arcgis.com/a2nS8siweXHvPShD/arcgis/rest/services
- **API:** https://services.arcgis.com/a2nS8siweXHvPShD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Salina

`government.usgis_city_of_salina_services.list` · `GET /services` · passed 3/3 live tests, ~192 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_salina_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Facilities (City of Salina)

`government.usgis_city_of_salina_top1.get` · `GET /services/Facilities/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Facilities in Salina KS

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
  "action": "government.usgis_city_of_salina_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Meter Pits Feature Layer (City of Salina)

`government.usgis_city_of_salina_top2.get` · `GET /services/Meter_Pits_Feature_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

City of Salina - Water Meter Pits (Inspections)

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
  "action": "government.usgis_city_of_salina_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AddressPoints LAMA (City of Salina)

`government.usgis_city_of_salina_top3.get` · `GET /services/AddressPoints_LAMA/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Address Points including vacant lots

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
  "action": "government.usgis_city_of_salina_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Salina

`government.usgis_city_of_salina_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Facilities"` |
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
  "action": "government.usgis_city_of_salina_rows.get",
  "inputs": {
    "service": "Facilities",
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

