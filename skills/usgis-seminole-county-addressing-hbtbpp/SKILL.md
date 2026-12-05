# Seminole County Addressing

Public records and map data published by Seminole County Addressing in the United States: Energov Production Map WFL1, Recreation Parks WFL1, EnerGov WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/hbtBppF7t3PpouVf/arcgis/rest/services
- **API:** https://services5.arcgis.com/hbtBppF7t3PpouVf/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Seminole County Addressing

`government.usgis_seminole_count_services.list` · `GET /services` · passed 3/3 live tests, ~227 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_seminole_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Energov Production Map WFL1 (Seminole County Addressing)

`government.usgis_seminole_count_top1.get` · `GET /services/Energov_Production_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Energov Production Map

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
  "action": "government.usgis_seminole_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Recreation Parks WFL1 (Seminole County Addressing)

`government.usgis_seminole_count_top2.get` · `GET /services/Recreation___Parks_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

This map highlights all the parks and recreational areas located within the City of Winter Springs.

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
  "action": "government.usgis_seminole_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EnerGov WFL1 (Seminole County Addressing)

`government.usgis_seminole_count_top3.get` · `GET /services/EnerGov_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Parcels, Addresses, Subdivisions, Zoning, and Future Land Use for use in permitting software for the City of Winter Springs, Florida.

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
  "action": "government.usgis_seminole_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Seminole County Addressing

`government.usgis_seminole_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~21 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Energov_Production_Map_WFL1"` |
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
  "action": "government.usgis_seminole_count_rows.get",
  "inputs": {
    "service": "Energov_Production_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

