# Baton Rouge Police Department

Public records and map data published by Baton Rouge Police Department in the United States: BRPD Comm Div Summary Data Public View, BRPD Comm Div Summary Data2, Ready 4 Life CAD Data.

- **Category:** government
- **Website:** https://services7.arcgis.com/w9KefBd0vxjnp6IW/arcgis/rest/services
- **API:** https://services7.arcgis.com/w9KefBd0vxjnp6IW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Baton Rouge Police Department

`government.usgis_baton_rouge_po_services.list` · `GET /services` · passed 3/3 live tests, ~185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_baton_rouge_po_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BRPD Comm Div Summary Data2 (Baton Rouge Police Department)

`government.usgis_baton_rouge_po_top2.get` · `GET /services/BRPD_Comm_Div_Summary_Data2/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Calls for service (CFS) responded to by the Baton Rouge Police Department (BRPD) and dispatched using Computer Aided Dispatch (CAD) software. CFS are in the City of Baton Rouge, East Baton Rouge Parish, Louisiana and surrounding areas. Data is from Oct 1st, 2019 to current.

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
  "action": "government.usgis_baton_rouge_po_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/BRPD_Comm_Div_Summary_Data_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Ready_4_Life_CAD_Data/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

