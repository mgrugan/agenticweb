# Source: Minnesota Department of Agriculture

Public records and map data published by Source: Minnesota Department of Agriculture in the United States: MDA Soil Temp Network RRAF, Boundary of Minnesota, Canning or Freezing Site.

- **Category:** government
- **Website:** https://gis.mda.state.mn.us/arcgis/rest/services
- **API:** https://gis.mda.state.mn.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Source: Minnesota Department of Agric…

`government.usgis_gis_mda_state_services.list` · `GET /services` · passed 3/3 live tests, ~55 ms

List the map data services published by Source: Minnesota Department of Agriculture

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_mda_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MDA Soil Temp Network RRAF (Source: Minnesota Department of Agriculture)

`government.usgis_gis_mda_state_top1.get` · `GET /services/MDA_Soil_Temp_Network/MDA_Soil_Temp_Network/MapServer/0/query` · passed 3/3 live tests, ~3972 ms

MDA Soil Temp Network RRAF, published by Source: Minnesota Department of Agriculture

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
  "action": "government.usgis_gis_mda_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Boundary of Minnesota (Source: Minnesota Department of Agriculture)

`government.usgis_gis_mda_state_top2.get` · `GET /services/MDA_Water_Quality_Monitoring/Water_Quality_Monitoring_Pesticides/MapServer/0/query` · passed 3/3 live tests, ~6258 ms

Boundary of Minnesota, published by Source: Minnesota Department of Agriculture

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
  "action": "government.usgis_gis_mda_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Canning or Freezing Site (Source: Minnesota Department of Agriculture)

`government.usgis_gis_mda_state_top3.get` · `GET /services/MDA_FoodForThought/MDA_Food_For_Thought_v2024/MapServer/0/query` · passed 3/3 live tests, ~84 ms

Canning or freezing businesses in Minnesota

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
  "action": "government.usgis_gis_mda_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.mda.state.mn.us.

