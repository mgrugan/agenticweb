# Federal Emergency Management Agency

Public records and map data published by Federal Emergency Management Agency in the United States: Zoning View, Conservation, FEMANationalFloodHazardLayer.

- **Category:** government
- **Website:** https://services8.arcgis.com/e79da2LBxIrnj0jp/arcgis/rest/services
- **API:** https://services8.arcgis.com/e79da2LBxIrnj0jp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Emergency Management Agency

`government.usgis_federal_emerge_services.list` · `GET /services` · passed 3/3 live tests, ~152 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_federal_emerge_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Conservation (Federal Emergency Management Agency)

`government.usgis_federal_emerge_top2.get` · `GET /services/Conservation/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Map of Conservation Data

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
  "action": "government.usgis_federal_emerge_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMANationalFloodHazardLayer (Federal Emergency Management Agency)

`government.usgis_federal_emerge_top3.get` · `GET /services/FEMANationalFloodHazardLayer/FeatureServer/2/query` · passed 3/3 live tests, ~89 ms

The FIRM is the basis for floodplain management, mitigation, and insurance activities for the National Flood Insurance Program (NFIP). Insurance applications include enforcement of the mandatory purchase requirement of the Flood Disaster Protection Act, which "... requires the purchase of flood insu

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
  "action": "government.usgis_federal_emerge_top3.get",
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

- `/services/Zoning_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

