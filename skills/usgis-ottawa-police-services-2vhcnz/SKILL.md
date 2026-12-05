# Ottawa Police Services

Public records and map data published by Ottawa Police Services in the United States: OPS Neighbourhoods Open Data, Bike Theft, CSDP Boundary Layer.

- **Category:** government
- **Website:** https://services7.arcgis.com/2vhcNzw0NfUwAD3d/arcgis/rest/services
- **API:** https://services7.arcgis.com/2vhcNzw0NfUwAD3d/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ottawa Police Services

`government.usgis_ottawa_police_services.list` · `GET /services` · passed 3/3 live tests, ~193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ottawa_police_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bike Theft (Ottawa Police Services)

`government.usgis_ottawa_police_top2.get` · `GET /services/Bike_Theft_Open_Data/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Bike Theft is the act of taking another person's bicycle. Bike Theft figures represent the number of vehicles stolen. This dataset contains bike theft occurrences from 2018 - 2024.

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
  "action": "government.usgis_ottawa_police_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CSDP Boundary Layer (Ottawa Police Services)

`government.usgis_ottawa_police_top3.get` · `GET /services/CSDP_Boundary_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Boundary file of the City of Ottawa based on OPS operating districts as of October 2025; file was geoprocessed as one layer.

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
  "action": "government.usgis_ottawa_police_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/ONS_2017/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

