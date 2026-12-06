# Energy Information Administration (EIA)

Public records and map data published by Energy Information Administration (EIA) in the United States: U.S. Counties & Equivalent Entities, Surface and Underground Coal Mines in the U.S., Windstorm Paths in the U.S..

- **Category:** government
- **Website:** https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services
- **API:** https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Energy Information Administration (EIA)

`government.usgis_energy_informa_services.list` · `GET /services` · passed 3/3 live tests, ~1359 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_energy_informa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### U.S. Counties & Equivalent Entities (Energy Information Administration (EIA))

`government.usgis_energy_informa_top1.get` · `GET /services/TIGERweb_Counties_v1/FeatureServer/0/query` · passed 3/3 live tests, ~197 ms

This feature layer, utilizing National Geospatial Data Asset (NGDA) data from the U.S. Census Bureau, depicts counties and their equivalent entities in the United States. This layer is checked weekly for updates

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
  "action": "government.usgis_energy_informa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Windstorm Paths in the U.S. (Energy Information Administration (EIA))

`government.usgis_energy_informa_top3.get` · `GET /services/Windstorm_Paths_in_the_US_1/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

This feature layer, utilizing data from the National Oceanic and Atmospheric Administration, displays windstorm paths in the United States between 1955 and 2025. This layer is checked annually for updates.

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
  "action": "government.usgis_energy_informa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Energy Information Administration (…

`government.usgis_energy_informa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

Get rows from any data layer published by Energy Information Administration (EIA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TIGERweb_Counties_v1"` |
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
  "action": "government.usgis_energy_informa_rows.get",
  "inputs": {
    "service": "TIGERweb_Counties_v1",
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

- `/services/Surface_and_Underground_Coal_Mines_in_the_US/FeatureServer/0/query`: failed live test: site returned an error

