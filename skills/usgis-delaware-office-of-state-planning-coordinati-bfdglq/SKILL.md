# Delaware Office of State Planning Coordination

Public records and map data published by Delaware Office of State Planning Coordination in the United States: PollingPlaces EarlyVoting 2023, PollingPlaces EarlyVoting 2024, PollingPlaces And EarlyVoting Official.

- **Category:** government
- **Website:** https://services1.arcgis.com/bFDgLqS5IyUBQLAd/arcgis/rest/services
- **API:** https://services1.arcgis.com/bFDgLqS5IyUBQLAd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Delaware Office of State Planning Coo…

`government.usgis_delaware_offic_services.list` · `GET /services` · passed 3/3 live tests, ~369 ms

List the map data services published by Delaware Office of State Planning Coordination

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_delaware_offic_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/PollingPlaces_EarlyVoting_2023/FeatureServer/0/query`: failed live test: site returned an error
- `/services/PollingPlaces_EarlyVoting_2024/FeatureServer/0/query`: failed live test: site returned an error
- `/services/PollingPlaces_And_EarlyVoting_Official/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

