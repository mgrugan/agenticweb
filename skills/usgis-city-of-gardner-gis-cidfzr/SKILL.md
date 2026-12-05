# City of Gardner ~ GIS

Public records and map data published by City of Gardner ~ GIS in the United States: Zoning, Gardner Voting Precincts, Municipalities.

- **Category:** government
- **Website:** https://services1.arcgis.com/CiDFZRF8tPP0obyL/arcgis/rest/services
- **API:** https://services1.arcgis.com/CiDFZRF8tPP0obyL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Gardner ~ GIS

`government.usgis_city_of_gardne_services.list` · `GET /services` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_gardne_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning (City of Gardner ~ GIS)

`government.usgis_city_of_gardne_top1.get` · `GET /services/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

***Does not contain updated Flood Plain Overlay.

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
  "action": "government.usgis_city_of_gardne_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gardner Voting Precincts (City of Gardner ~ GIS)

`government.usgis_city_of_gardne_top2.get` · `GET /services/Gardner/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

Precincts are geographic areas used by governments for elections. In Massachusetts, precincts are combined into wards, which are usually used to define local election districts. Only cities have both wards and precincts; municipalities designated as towns contain one or more precincts and no wards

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
  "action": "government.usgis_city_of_gardne_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipalities (City of Gardner ~ GIS)

`government.usgis_city_of_gardne_top3.get` · `GET /services/Municipalities/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

This datalayer was created for the purposes of providing an up-to-date polygon version of the city and town boundaries for the 351 municipalities of the Commonwealth of Massachusetts. Mapping was based on surveyed coordinates as recorded in the Harbor and Lands Commission Town Boundary Atlas, mainta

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
  "action": "government.usgis_city_of_gardne_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Gardner ~ GIS

`government.usgis_city_of_gardne_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning"` |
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
  "action": "government.usgis_city_of_gardne_rows.get",
  "inputs": {
    "service": "Zoning",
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

