# Cass County GIS Department

Public records and map data published by Cass County GIS Department in the United States: ElectionMap, ConservationOnline, Quarries.

- **Category:** government
- **Website:** https://services5.arcgis.com/eHyt8947T5J7E6mI/arcgis/rest/services
- **API:** https://services5.arcgis.com/eHyt8947T5J7E6mI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cass County GIS Department

`government.usgis_cass_county_gi_services.list` · `GET /services` · passed 3/3 live tests, ~180 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cass_county_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ConservationOnline (Cass County GIS Department)

`government.usgis_cass_county_gi_top2.get` · `GET /services/ConservationOnline/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Conservation Map for Cass County Parks & Cemeteries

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
  "action": "government.usgis_cass_county_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Quarries (Cass County GIS Department)

`government.usgis_cass_county_gi_top3.get` · `GET /services/Quarries/FeatureServer/0/query` · passed 3/3 live tests, ~673 ms

Quarry Information for Cass County, Iowa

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
  "action": "government.usgis_cass_county_gi_top3.get",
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

- `/services/ElectionMap/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

