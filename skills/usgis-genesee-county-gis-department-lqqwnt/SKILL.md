# Genesee County GIS Department

Public records and map data published by Genesee County GIS Department in the United States: COF Voting Precincts, RoadClosures public, Streetlight Reporting Database Field PublicReporter.

- **Category:** government
- **Website:** https://services5.arcgis.com/lqqWNtSxx8Akj04A/arcgis/rest/services
- **API:** https://services5.arcgis.com/lqqWNtSxx8Akj04A/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Genesee County GIS Department

`government.usgis_genesee_county_services.list` · `GET /services` · passed 3/3 live tests, ~169 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_genesee_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadClosures public (Genesee County GIS Department)

`government.usgis_genesee_county_top2.get` · `GET /services/RoadClosures_9676d33251db4a2e843e1bbf30341b88_public/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

A public view of current and planned road blocks, road closures with location affected, and detour routes.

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
  "action": "government.usgis_genesee_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/COF_Voting_Precincts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Streetlight_Reporting_Database_Field_PublicReporter/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

