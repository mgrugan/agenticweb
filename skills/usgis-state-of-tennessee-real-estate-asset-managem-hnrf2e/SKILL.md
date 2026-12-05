# State of Tennessee Real Estate Asset Management

Public records and map data published by State of Tennessee Real Estate Asset Management in the United States: Tennessee State Land Public, Tennessee Buildings Public.

- **Category:** government
- **Website:** https://services8.arcgis.com/hnrf2eRMHkfDhePO/arcgis/rest/services
- **API:** https://services8.arcgis.com/hnrf2eRMHkfDhePO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State of Tennessee Real Estate Asset …

`government.usgis_state_of_tenne_services.list` · `GET /services` · passed 3/3 live tests, ~120 ms

List the map data services published by State of Tennessee Real Estate Asset Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_state_of_tenne_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tennessee Buildings Public (State of Tennessee Real Estate Asset Management)

`government.usgis_state_of_tenne_top2.get` · `GET /services/Tennessee_Buildings_Public/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Dataset of buildings owned by the State of Tennessee, including departmental management and asset status information. Updated on around the 15th of each month. Please report any errors in the data to chuck.j.sutherland@tn.gov.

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
  "action": "government.usgis_state_of_tenne_top2.get",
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

- `/services/State_Owned_Land_Public/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

