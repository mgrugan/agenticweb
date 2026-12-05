# New York State Department of Environmental Conservation

Public records and map data published by New York State Department of Environmental Conservation in the United States: DEC Freshwater Wetlands, Oswego County Active Tax Parcels, Proposed Parcels Public.

- **Category:** government
- **Website:** https://services3.arcgis.com/0dC3T96jvK0z64NH/arcgis/rest/services
- **API:** https://services3.arcgis.com/0dC3T96jvK0z64NH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New York State Department of Environm…

`government.usgis_new_york_state_services.list` · `GET /services` · passed 3/3 live tests, ~227 ms

List the map data services published by New York State Department of Environmental Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_york_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oswego County Active Tax Parcels (New York State Department of Environmental …

`government.usgis_new_york_state_top2.get` · `GET /services/parcelsActive_view/FeatureServer/0/query` · passed 3/3 live tests, ~177 ms

Parcels in Oswego County, NY as originally drawn by Stewart Mapping Services, Inc of San Antonio Texas, but with topology corrected by Oswego County Department of Real Property Tax Services.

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
  "action": "government.usgis_new_york_state_top2.get",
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

- `/services/DEC_Wetlands/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Proposed_Parcels_Public/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

