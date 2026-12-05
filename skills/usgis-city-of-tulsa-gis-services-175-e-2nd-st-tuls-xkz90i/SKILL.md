# City of Tulsa GIS Services - 175 E 2nd St Tulsa OK 74103

Public records and map data published by City of Tulsa GIS Services - 175 E 2nd St Tulsa OK 74103 in the United States: NCI, Council Districts, planitulsa.

- **Category:** government
- **Website:** https://services2.arcgis.com/XkZ90iCdbTJ9oNXl/arcgis/rest/services
- **API:** https://services2.arcgis.com/XkZ90iCdbTJ9oNXl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Tulsa GIS Services - 175 E 2n…

`government.usgis_city_of_tulsa_services.list` · `GET /services` · passed 3/3 live tests, ~355 ms

List the map data services published by City of Tulsa GIS Services - 175 E 2nd St Tulsa OK 74103

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_tulsa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NCI (City of Tulsa GIS Services - 175 E 2nd St Tulsa OK 74103)

`government.usgis_city_of_tulsa_top1.get` · `GET /services/NCI/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

NCI data by category for the NCI Data Point Explorer Storymap Collection.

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
  "action": "government.usgis_city_of_tulsa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Council Districts (City of Tulsa GIS Services - 175 E 2nd St Tulsa OK 74103)

`government.usgis_city_of_tulsa_top2.get` · `GET /services/Council_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

For use in the identification and location of Council Districts in the city limits of Tulsa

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
  "action": "government.usgis_city_of_tulsa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Planitulsa (City of Tulsa GIS Services - 175 E 2nd St Tulsa OK 74103)

`government.usgis_city_of_tulsa_top3.get` · `GET /services/planitulsa/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

planitulsa Development Review Guide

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
  "action": "government.usgis_city_of_tulsa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Tulsa GIS Services - 175 E …

`government.usgis_city_of_tulsa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by City of Tulsa GIS Services - 175 E 2nd St Tulsa OK 74103

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NCI"` |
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
  "action": "government.usgis_city_of_tulsa_rows.get",
  "inputs": {
    "service": "NCI",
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

