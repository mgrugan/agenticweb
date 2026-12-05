# coagis.cabq.gov

Public records and map data published by coagis.cabq.gov in the United States: APD Incidents, Streetlighting Known Issues Public View.

- **Category:** government
- **Website:** https://coagis.cabq.gov/server/rest/services
- **API:** https://coagis.cabq.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by coagis.cabq.gov

`government.usgis_coagis_cabq_services.list` · `GET /services` · passed 3/3 live tests, ~95 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_coagis_cabq_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### APD Incidents (coagis.cabq.gov)

`government.usgis_coagis_cabq_top1.get` · `GET /services/PublicSafety/APD_Incidents/FeatureServer/0/query` · passed 3/3 live tests, ~516 ms

This layer displays APD's daily calls for service (incidents) for the last 180 days. Information is generalized and anonymous.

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
  "action": "government.usgis_coagis_cabq_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://coagis.cabq.gov.

## Not used

- `/services/Hosted/Streetlighting_Known_Issues_Public_View/FeatureServer/0/query`: failed live test: site returned an error

