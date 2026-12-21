# City of St. Petersburg

Public records and map data published by City of St. Petersburg in the United States: USA Flood Hazard StPete Clip, District2 MP GroundSetting, Economic Development.

- **Category:** government
- **Website:** https://services2.arcgis.com/9qPLjNtocjo438CJ/arcgis/rest/services
- **API:** https://services2.arcgis.com/9qPLjNtocjo438CJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of St. Petersburg

`government.usgis_city_of_st_pet_services.list` · `GET /services` · passed 3/3 live tests, ~511 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_st_pet_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### USA Flood Hazard StPete Clip (City of St. Petersburg)

`government.usgis_city_of_st_pet_top1.get` · `GET /services/USA_Flood_Hazard_StPete_Clip/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

USA Flood Hazards Clipped by St Pete City Limit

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
  "action": "government.usgis_city_of_st_pet_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### District2 MP GroundSetting (City of St. Petersburg)

`government.usgis_city_of_st_pet_top2.get` · `GET /services/District2_MP_GroundSetting/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

District2 MP GroundSetting, published by City of St. Petersburg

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
  "action": "government.usgis_city_of_st_pet_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Economic Development (City of St. Petersburg)

`government.usgis_city_of_st_pet_top3.get` · `GET /services/Economic_Development/FeatureServer/1/query` · passed 3/3 live tests, ~62 ms

Economic Development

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
  "action": "government.usgis_city_of_st_pet_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of St. Petersburg

`government.usgis_city_of_st_pet_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~21 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"USA_Flood_Hazard_StPete_Clip"` |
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
  "action": "government.usgis_city_of_st_pet_rows.get",
  "inputs": {
    "service": "USA_Flood_Hazard_StPete_Clip",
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

