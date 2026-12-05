# Salt Lake City

Public records and map data published by Salt Lake City in the United States: IP Inland Port Overlay, Airport Landscape Overlay, T Transitional Overlay.

- **Category:** government
- **Website:** https://services.arcgis.com/mMBpeYj0vPFotzbe/arcgis/rest/services
- **API:** https://services.arcgis.com/mMBpeYj0vPFotzbe/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Salt Lake City

`government.usgis_salt_lake_city_services.list` · `GET /services` · passed 3/3 live tests, ~2517 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_salt_lake_city_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### IP Inland Port Overlay (Salt Lake City)

`government.usgis_salt_lake_city_top1.get` · `GET /services/IP_Inland_Port_Overlay/FeatureServer/38/query` · passed 3/3 live tests, ~169 ms

Inland Port Overlay District. See 21A.34.150. Imposes additional regulations on properties within the Inland Port area, the boundary of which is defined by the State of Utah. Source: City Mapworks Server, Feb 2022.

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
  "action": "government.usgis_salt_lake_city_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Airport Landscape Overlay (Salt Lake City)

`government.usgis_salt_lake_city_top2.get` · `GET /services/Airport_Landscape_Overlay/FeatureServer/32/query` · passed 3/3 live tests, ~684 ms

Airport Landscape Overlay. See 21A.34.040.EE and FF. Regulates landscaping within the overlay and includes exemptions from normal landscape requirements of the zoning code. Source: City Mapworks Server, Feb 2022.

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
  "action": "government.usgis_salt_lake_city_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### T Transitional Overlay (Salt Lake City)

`government.usgis_salt_lake_city_top3.get` · `GET /services/T_Transitional_Overlay/FeatureServer/46/query` · passed 3/3 live tests, ~158 ms

Transitional Overlay District. See 21A.34.030. Includes additional regulations on uses, site design, height, and lot dimensions. Source: City Mapworks Server, February 2022.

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
  "action": "government.usgis_salt_lake_city_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Salt Lake City

`government.usgis_salt_lake_city_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~507 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"IP_Inland_Port_Overlay"` |
| `layer` | yes | integer | `38` |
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
  "action": "government.usgis_salt_lake_city_rows.get",
  "inputs": {
    "service": "IP_Inland_Port_Overlay",
    "layer": 38,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

