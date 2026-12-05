# City of La Mesa (Community Development – Planning Division)

Public records and map data published by City of La Mesa (Community Development – Planning Division) in the United States: Specific Plans, City Boundary, Fire Hazard Severity Zones (FHSZ).

- **Category:** government
- **Website:** https://services3.arcgis.com/iYP51zxNr6TITn6r/arcgis/rest/services
- **API:** https://services3.arcgis.com/iYP51zxNr6TITn6r/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of La Mesa (Community Developmen…

`government.usgis_city_of_la_mes_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

List the map data services published by City of La Mesa (Community Development – Planning Division)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_la_mes_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Boundary (City of La Mesa (Community Development – Planning Division))

`government.usgis_city_of_la_mes_top2.get` · `GET /services/CityBoundary/FeatureServer/1/query` · passed 3/3 live tests, ~110 ms

Authoritative administrative boundary for the City of La Mesa, updated to reflect a recent annexation.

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
  "action": "government.usgis_city_of_la_mes_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Hazard Severity Zones (FHSZ) (City of La Mesa (Community Development – P…

`government.usgis_city_of_la_mes_top3.get` · `GET /services/FireHazardSeverityZones_group/FeatureServer/7/query` · passed 3/3 live tests, ~90 ms

This group contains fire hazard severity zone layers clipped to (1) the City of La Mesa boundary and (2) a 2-mile square buffer surrounding the city, based on CAL FIRE’s March 24, 2025 release for Local Responsibility Areas (Phase 4).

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
  "action": "government.usgis_city_of_la_mes_top3.get",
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

- `/services/SpecificPlans_group/FeatureServer/15/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

