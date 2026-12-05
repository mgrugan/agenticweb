# The City of Oxnard GIS Division.

Public records and map data published by The City of Oxnard GIS Division. in the United States: ML Zoning Layers, CityOwnedProperty2019, Ownership Maintenance Responsibility.

- **Category:** government
- **Website:** https://services3.arcgis.com/PWexKTkN39Lf339y/arcgis/rest/services
- **API:** https://services3.arcgis.com/PWexKTkN39Lf339y/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The City of Oxnard GIS Division

`government.usgis_the_city_of_ox_services.list` · `GET /services` · passed 3/3 live tests, ~163 ms

List the map data services published by The City of Oxnard GIS Division.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_city_of_ox_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityOwnedProperty2019 (The City of Oxnard GIS Division.)

`government.usgis_the_city_of_ox_top2.get` · `GET /services/CityOwnedProperty2019/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

City owned properties in the City of Oxnard, CA.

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
  "action": "government.usgis_the_city_of_ox_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ownership Maintenance Responsibility (The City of Oxnard GIS Division.)

`government.usgis_the_city_of_ox_top3.get` · `GET /services/Ownership_Maintenance_Responsibility/FeatureServer/9/query` · passed 3/3 live tests, ~104 ms

Areas of different jurisdictions.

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
  "action": "government.usgis_the_city_of_ox_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/ML_Zoning_Layers/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

