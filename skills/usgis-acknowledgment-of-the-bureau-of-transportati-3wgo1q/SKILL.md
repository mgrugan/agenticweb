# Acknowledgment of the Bureau of Transportation Statistics (BTS).

Public records and map data published by Acknowledgment of the Bureau of Transportation Statistics (BTS). in the United States: US Time zone, Georgian Bay Salmon Aquaculture Proposal in Bruce County WFL1, Toronto Crimes GPKG.

- **Category:** government
- **Website:** https://services.arcgis.com/3wgo1qnFL7YLB8lT/arcgis/rest/services
- **API:** https://services.arcgis.com/3wgo1qnFL7YLB8lT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Acknowledgment of the Bureau of Trans…

`government.usgis_acknowledgment_services.list` · `GET /services` · passed 3/3 live tests, ~5334 ms

List the map data services published by Acknowledgment of the Bureau of Transportation Statistics (BTS).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_acknowledgment_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Georgian Bay Salmon Aquaculture Proposal in Bruce County WFL1 (Acknowledgment…

`government.usgis_acknowledgment_top2.get` · `GET /services/Georgian_Bay_Salmon_Aquaculture_Proposal_in_Bruce_County_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

This is a web map that considers all of the potential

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
  "action": "government.usgis_acknowledgment_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/US_Time_zone/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Toronto_Crimes_GPKG/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

