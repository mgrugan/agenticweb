# City of Oviedo

Public records and map data published by City of Oviedo in the United States: Reindeer Tracks, Oviedo Habitats WFL1, InsideOutside.

- **Category:** government
- **Website:** https://services.arcgis.com/0EfLIvtSLPR9PKI2/arcgis/rest/services
- **API:** https://services.arcgis.com/0EfLIvtSLPR9PKI2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Oviedo

`government.usgis_city_of_oviedo_services.list` · `GET /services` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_oviedo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Reindeer Tracks (City of Oviedo)

`government.usgis_city_of_oviedo_top1.get` · `GET /services/SantasRoute/FeatureServer/4/query` · passed 3/3 live tests, ~127 ms

Santa Tracker throughout the City of Oviedo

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
  "action": "government.usgis_city_of_oviedo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Oviedo Habitats WFL1 (City of Oviedo)

`government.usgis_city_of_oviedo_top2.get` · `GET /services/Oviedo_Habitats_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~156 ms

Visualization of habitats present within Coty of Oviedo boundary. Includes previous wildlife sightings and trails present in Oviedo.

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
  "action": "government.usgis_city_of_oviedo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### InsideOutside (City of Oviedo)

`government.usgis_city_of_oviedo_top3.get` · `GET /services/InsideOutside/FeatureServer/0/query` · passed 3/3 live tests, ~170 ms

Oviedo Information Service for Oviedo addresses inside and outside of the city limits.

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
  "action": "government.usgis_city_of_oviedo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Oviedo

`government.usgis_city_of_oviedo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SantasRoute"` |
| `layer` | yes | integer | `4` |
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
  "action": "government.usgis_city_of_oviedo_rows.get",
  "inputs": {
    "service": "SantasRoute",
    "layer": 4,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

