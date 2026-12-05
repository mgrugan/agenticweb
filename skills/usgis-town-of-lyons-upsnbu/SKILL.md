# Town of Lyons

Public records and map data published by Town of Lyons in the United States: Town of Lyons Parks and Recreation, Licensed Short Term Rental.

- **Category:** government
- **Website:** https://services1.arcgis.com/upSnbuH7dAfu37yT/arcgis/rest/services
- **API:** https://services1.arcgis.com/upSnbuH7dAfu37yT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Lyons

`government.usgis_town_of_lyons_services.list` · `GET /services` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_lyons_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Town of Lyons Parks and Recreation (Town of Lyons)

`government.usgis_town_of_lyons_top1.get` · `GET /services/ParksRecreation_PublicView/FeatureServer/0/query` · passed 3/3 live tests, ~235 ms

Parks owned by the Town of Lyons, Colorado.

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
  "action": "government.usgis_town_of_lyons_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Licensed Short Term Rental (Town of Lyons)

`government.usgis_town_of_lyons_top2.get` · `GET /services/Licensesed_Short_Term_Rental/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Short-term rental accommodations in Lyons, Colorado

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
  "action": "government.usgis_town_of_lyons_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Lyons

`government.usgis_town_of_lyons_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ParksRecreation_PublicView"` |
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
  "action": "government.usgis_town_of_lyons_rows.get",
  "inputs": {
    "service": "ParksRecreation_PublicView",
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

