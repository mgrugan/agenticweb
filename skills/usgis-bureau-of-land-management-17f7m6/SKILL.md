# Bureau of Land Management

Public records and map data published by Bureau of Land Management in the United States: PADUS Hel Clip Ownership, PADUS Hel Clip GapStatus, US EIA Uranium Identified Resource Areas.

- **Category:** government
- **Website:** https://services3.arcgis.com/17F7m6SrhCakwCcI/arcgis/rest/services
- **API:** https://services3.arcgis.com/17F7m6SrhCakwCcI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bureau of Land Management

`government.usgis_bureau_of_land_services.list` · `GET /services` · passed 3/3 live tests, ~326 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bureau_of_land_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### US EIA Uranium Identified Resource Areas (Bureau of Land Management)

`government.usgis_bureau_of_land_top3.get` · `GET /services/US_EIA_Uranium_Identified_Resource_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

US Uranium Identified areas (US EIA 2020)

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
  "action": "government.usgis_bureau_of_land_top3.get",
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

- `/services/PADUS_Hel_Clip_Ownership/FeatureServer/0/query`: failed live test: site returned an error
- `/services/PADUS_Hel_Clip_GapStatus/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

