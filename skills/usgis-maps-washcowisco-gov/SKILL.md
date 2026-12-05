# maps.washcowisco.gov

Public records and map data published by maps.washcowisco.gov in the United States: Political Districts and Census, Current Parcels.

- **Category:** government
- **Website:** https://maps.washcowisco.gov/server/rest/services
- **API:** https://maps.washcowisco.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.washcowisco.gov

`government.usgis_maps_washcowis_services.list` · `GET /services` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_washcowis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Current Parcels (maps.washcowisco.gov)

`government.usgis_maps_washcowis_top2.get` · `GET /services/WashCoGIS/CurrentParcelSearch/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Current parcel records with ownership, mailing, assessment, and district attributes for an area in Wisconsin.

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
  "action": "government.usgis_maps_washcowis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.washcowisco.gov.

## Not used

- `/services/WashCoGIS/Political_Districts_and_Census/FeatureServer/0/query`: failed live test: timeout

