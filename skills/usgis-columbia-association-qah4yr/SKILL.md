# Columbia Association

Public records and map data published by Columbia Association in the United States: Columbia Association Pool Status Form, Columbia Association EV Charging Stations, Access and Request Points Dataset for External Projects.

- **Category:** government
- **Website:** https://services8.arcgis.com/Qah4YRlnA96tI4X9/arcgis/rest/services
- **API:** https://services8.arcgis.com/Qah4YRlnA96tI4X9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Columbia Association

`government.usgis_columbia_assoc_services.list` · `GET /services` · passed 3/3 live tests, ~209 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_columbia_assoc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Access and Request Points Dataset for External Projects (Columbia Association)

`government.usgis_columbia_assoc_top3.get` · `GET /services/accessandrequestpoint_aug_29_2025/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

Dataset containing detailed access and request points for External infrastructure projects, including applicant and contractor information along with contract and project details.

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
  "action": "government.usgis_columbia_assoc_top3.get",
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

- `/services/CA_Ammenities/FeatureServer/0/query`: failed live test: site returned an error
- `/services/nQj4j/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

