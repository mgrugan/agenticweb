# City of Kenosha WI

Public records and map data published by City of Kenosha WI in the United States: Waste Recycling Routes, WasteAddressIDTool, WasteAddressCartData.

- **Category:** government
- **Website:** https://services1.arcgis.com/dEWY7aW7h9zHrSP9/arcgis/rest/services
- **API:** https://services1.arcgis.com/dEWY7aW7h9zHrSP9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Kenosha WI

`government.usgis_city_of_kenosh_services.list` · `GET /services` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_kenosh_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Waste Recycling Routes (City of Kenosha WI)

`government.usgis_city_of_kenosh_top1.get` · `GET /services/Waste_Recycling_Routes/FeatureServer/0/query` · passed 3/3 live tests, ~182 ms

City of Kenosha Waste & Recycling Routes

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
  "action": "government.usgis_city_of_kenosh_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WasteAddressIDTool (City of Kenosha WI)

`government.usgis_city_of_kenosh_top2.get` · `GET /services/WasteAddressIDTool/FeatureServer/0/query` · passed 3/3 live tests, ~218 ms

City of Kenosha parcel layer used to query information regarding waste and recycling collection days.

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
  "action": "government.usgis_city_of_kenosh_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WasteAddressCartData (City of Kenosha WI)

`government.usgis_city_of_kenosh_top3.get` · `GET /services/WasteAddressCartData/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Waste Cart Lookup Data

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
  "action": "government.usgis_city_of_kenosh_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Kenosha WI

`government.usgis_city_of_kenosh_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Waste_Recycling_Routes"` |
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
  "action": "government.usgis_city_of_kenosh_rows.get",
  "inputs": {
    "service": "Waste_Recycling_Routes",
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

