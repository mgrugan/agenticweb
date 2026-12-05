# City of Yankton

Public records and map data published by City of Yankton in the United States: Garbage Recycling Days, Garbage Parcels Test, InfrastructureProjects.

- **Category:** government
- **Website:** https://services3.arcgis.com/aVepqWph7Jkj1aWl/arcgis/rest/services
- **API:** https://services3.arcgis.com/aVepqWph7Jkj1aWl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Yankton

`government.usgis_city_of_yankto_services.list` · `GET /services` · passed 3/3 live tests, ~198 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_yankto_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Garbage Recycling Days (City of Yankton)

`government.usgis_city_of_yankto_top1.get` · `GET /services/Garbage_Recycling_Days/FeatureServer/0/query` · passed 3/3 live tests, ~194 ms

Garbage and Recycling Addresses and Days for the City of Yankton, SD Updated 12/30/2021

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
  "action": "government.usgis_city_of_yankto_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Garbage Parcels Test (City of Yankton)

`government.usgis_city_of_yankto_top2.get` · `GET /services/Garbage_Parcels_Test/FeatureServer/0/query` · passed 3/3 live tests, ~193 ms

Yankton Parcels for Garbage/Recycling Map Updated 03/28/2025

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
  "action": "government.usgis_city_of_yankto_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### InfrastructureProjects (City of Yankton)

`government.usgis_city_of_yankto_top3.get` · `GET /services/InfrastructureProjects_38e1ba329c90455caaa5b6e34efab52f/FeatureServer/0/query` · passed 3/3 live tests, ~276 ms

A feature layer used to store infrastructure projects.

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
  "action": "government.usgis_city_of_yankto_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Yankton

`government.usgis_city_of_yankto_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Garbage_Recycling_Days"` |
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
  "action": "government.usgis_city_of_yankto_rows.get",
  "inputs": {
    "service": "Garbage_Recycling_Days",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

