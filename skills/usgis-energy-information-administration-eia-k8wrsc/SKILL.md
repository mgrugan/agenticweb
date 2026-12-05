# Energy Information Administration (EIA)

Public records and map data published by Energy Information Administration (EIA) in the United States: Indianapolis Tourist Map, Surface and Underground Coal Mines in the USA.

- **Category:** government
- **Website:** https://services1.arcgis.com/k8WRSCmxGgCwZufI/arcgis/rest/services
- **API:** https://services1.arcgis.com/k8WRSCmxGgCwZufI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Energy Information Administration (EIA)

`government.usgis_energy_informa_services.list` · `GET /services` · passed 3/3 live tests, ~1061 ms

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

### Indianapolis Tourist Map (Energy Information Administration (EIA))

`government.usgis_energy_informa_top1.get` · `GET /services/Indianapolis_Tourist_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~212 ms

This a web map indicating tourist points of interest across Indianapolis highlighting bars, restaurants, hotels, and key attractions. In addition, the map includes such features as nearby lakes, key historical neighborhoods, and parks.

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

### Get rows from any data layer published by Energy Information Administration (…

`government.usgis_energy_informa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

Get rows from any data layer published by Energy Information Administration (EIA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Indianapolis_Tourist_Map_WFL1"` |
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
    "service": "Indianapolis_Tourist_Map_WFL1",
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

## Not used

- `/services/Surface_and_Underground_Coal_Mines_in_the_USA/FeatureServer/0/query`: failed live test: site returned an error

