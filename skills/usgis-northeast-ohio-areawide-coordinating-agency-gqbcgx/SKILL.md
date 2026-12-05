# Northeast Ohio Areawide Coordinating Agency

Public records and map data published by Northeast Ohio Areawide Coordinating Agency in the United States: NOACA FPA Boundaries and Prescriptions for Ohio EPA Online Map, NOACA - 2024 Environmental Justice Areas (Cuyahoga County).

- **Category:** government
- **Website:** https://services8.arcgis.com/GqBcgxMu2QWgtftB/arcgis/rest/services
- **API:** https://services8.arcgis.com/GqBcgxMu2QWgtftB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Northeast Ohio Areawide Coordinating …

`government.usgis_northeast_ohio_services.list` · `GET /services` · passed 3/3 live tests, ~146 ms

List the map data services published by Northeast Ohio Areawide Coordinating Agency

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_northeast_ohio_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NOACA - 2024 Environmental Justice Areas (Cuyahoga County) (Northeast Ohio Ar…

`government.usgis_northeast_ohio_top2.get` · `GET /services/Environmental_Justice_Area_2024/FeatureServer/0/query` · passed 3/3 live tests, ~750 ms

Environmental Justice Areas, defined by NOACA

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
  "action": "government.usgis_northeast_ohio_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/NOACA_FPA_Boundaries_and_Prescriptions_for_Ohio_EPA_Online_Map/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

