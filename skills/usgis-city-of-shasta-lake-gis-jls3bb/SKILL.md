# City of Shasta Lake GIS

Public records and map data published by City of Shasta Lake GIS in the United States: City of Shasta Lake City Limits, Historic Base Zoning, Road Centerline.

- **Category:** government
- **Website:** https://services9.arcgis.com/jlS3bBZGj44UAM9Z/arcgis/rest/services
- **API:** https://services9.arcgis.com/jlS3bBZGj44UAM9Z/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Shasta Lake GIS

`government.usgis_city_of_shasta_services.list` · `GET /services` · passed 3/3 live tests, ~345 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_shasta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Shasta Lake City Limits (City of Shasta Lake GIS)

`government.usgis_city_of_shasta_top1.get` · `GET /services/CityLimit/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

A feature class containing the City of Shasta Lake corporate limits.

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
  "action": "government.usgis_city_of_shasta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historic Base Zoning (City of Shasta Lake GIS)

`government.usgis_city_of_shasta_top2.get` · `GET /services/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

A layer representing historic base zoning designations in the City of Shasta Lake. A new General Plan has been adopted and is now in effect. To implement the new Plan, the City has also recently adopted an interim zoning ordinance. This ordinance addresses inconsistencies between the City’s current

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
  "action": "government.usgis_city_of_shasta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Centerline (City of Shasta Lake GIS)

`government.usgis_city_of_shasta_top3.get` · `GET /services/RoadCenterline/FeatureServer/0/query` · passed 3/3 live tests, ~231 ms

Roads in the City of Shasta Lake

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
  "action": "government.usgis_city_of_shasta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Shasta Lake GIS

`government.usgis_city_of_shasta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityLimit"` |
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
  "action": "government.usgis_city_of_shasta_rows.get",
  "inputs": {
    "service": "CityLimit",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

