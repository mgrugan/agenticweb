# New Jersey Department of Transportation

Public records and map data published by New Jersey Department of Transportation in the United States: NJDOT Public Airports, New Jersey Standard Route Id And Milepost, NJDOT Roadway Network.

- **Category:** government
- **Website:** https://services.arcgis.com/HggmsDF7UJsNN1FK/arcgis/rest/services
- **API:** https://services.arcgis.com/HggmsDF7UJsNN1FK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Jersey Department of Transportation

`government.usgis_new_jersey_dep_services.list` · `GET /services` · passed 3/3 live tests, ~392 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_jersey_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NJDOT Public Airports (New Jersey Department of Transportation)

`government.usgis_new_jersey_dep_top1.get` · `GET /services/NJDOT_Public_Airports/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

This map covers the New Jersey Aviation -Public Airport. This data has 41 Airpost throughout New Jersey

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
  "action": "government.usgis_new_jersey_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Jersey Standard Route Id And Milepost (New Jersey Department of Transport…

`government.usgis_new_jersey_dep_top2.get` · `GET /services/New_Jersey_Standard_Route_Id_And_Milepost/FeatureServer/0/query` · passed 3/3 live tests, ~212 ms

The New Jersey Department of Transportation (NJDOT) provides the "New Jersey Standard Route ID and Milepost" feature, which delivers a GIS representation covering 12,528 miles of mile points along state roads (Interstate, US, and NJ numbered roads), as well as the National Highway system.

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
  "action": "government.usgis_new_jersey_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NJDOT Roadway Network (New Jersey Department of Transportation)

`government.usgis_new_jersey_dep_top3.get` · `GET /services/New_Jersey_DOT_Roadway_Network/FeatureServer/0/query` · passed 3/3 live tests, ~175 ms

The New Jersey Department of Transportation (NJDOT) 2023 Straight Line Diagrams (SLDs) are a way to view roadways in a line format. The SLD network presents approximately 12,528 miles of State (Interstate, US and NJ numbered roads), National Highway System (NHS), Surface Transportation Program (STP)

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
  "action": "government.usgis_new_jersey_dep_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New Jersey Department of Transporta…

`government.usgis_new_jersey_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~118 ms

Get rows from any data layer published by New Jersey Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NJDOT_Public_Airports"` |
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
  "action": "government.usgis_new_jersey_dep_rows.get",
  "inputs": {
    "service": "NJDOT_Public_Airports",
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

