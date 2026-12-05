# Broward County BMSD PRD EPGMD

Public records and map data published by Broward County BMSD PRD EPGMD in the United States: BC cities, EcoDevOpportunities.

- **Category:** government
- **Website:** https://services1.arcgis.com/pSjP2dIrOd0DE2qH/arcgis/rest/services
- **API:** https://services1.arcgis.com/pSjP2dIrOd0DE2qH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Broward County BMSD PRD EPGMD

`government.usgis_broward_county_services.list` · `GET /services` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_broward_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EcoDevOpportunities (Broward County BMSD PRD EPGMD)

`government.usgis_broward_county_top2.get` · `GET /services/EcoDevOpportunities/FeatureServer/0/query` · passed 3/3 live tests, ~184 ms

Central CRA, East CRA, Brownsfield Area, and Opportunity Zones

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
  "action": "government.usgis_broward_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/BC_cities/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

