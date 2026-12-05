# Muckleshoot Trust Land Department

Public records and map data published by Muckleshoot Trust Land Department in the United States: Public Neighborhood, WA Tribes, Original Allotments.

- **Category:** government
- **Website:** https://services6.arcgis.com/gGlRS1WahxzuoQUZ/arcgis/rest/services
- **API:** https://services6.arcgis.com/gGlRS1WahxzuoQUZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Muckleshoot Trust Land Department

`government.usgis_muckleshoot_tr_services.list` · `GET /services` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_muckleshoot_tr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Neighborhood (Muckleshoot Trust Land Department)

`government.usgis_muckleshoot_tr_top1.get` · `GET /services/Public_Housing/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Basic polygon data set showing the primary Muckleshoot neighborhood names and other key landmarks.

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
  "action": "government.usgis_muckleshoot_tr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WA Tribes (Muckleshoot Trust Land Department)

`government.usgis_muckleshoot_tr_top2.get` · `GET /services/WA_Tribes/FeatureServer/19/query` · passed 3/3 live tests, ~162 ms

Paddle to Muckleshoot Canoe Journey Washington Tribes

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
  "action": "government.usgis_muckleshoot_tr_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Original Allotments (Muckleshoot Trust Land Department)

`government.usgis_muckleshoot_tr_top3.get` · `GET /services/Original_Allotments/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Historical original allotments of the Muckleshoot Indian Tribe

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
  "action": "government.usgis_muckleshoot_tr_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Muckleshoot Trust Land Department

`government.usgis_muckleshoot_tr_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Housing"` |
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
  "action": "government.usgis_muckleshoot_tr_rows.get",
  "inputs": {
    "service": "Public_Housing",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

