# services.sacog.org

Public records and map data published by services.sacog.org in the United States: Transit Stops Regional, City and County Boundary, Existing Broadband Data.

- **Category:** government
- **Website:** https://services.sacog.org/hosting/rest/services
- **API:** https://services.sacog.org/hosting/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by services.sacog.org

`government.usgis_services_sacog_services.list` · `GET /services` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_services_sacog_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Transit Stops Regional (services.sacog.org)

`government.usgis_services_sacog_top1.get` · `GET /services/Hosted/Transit_Stops_Regional/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Sacramento regional transit stops. Transit stops that are within the SACOG Planning area and Tahoe Basin. This is a full collection of all transit stops including Bus, Light Rail and Amtrak. Data is obtained from the GTFS or (General Transit Feed Specification) from the transit operator.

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
  "action": "government.usgis_services_sacog_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City and County Boundary (services.sacog.org)

`government.usgis_services_sacog_top2.get` · `GET /services/Boundary/City_and_County_Boundary/FeatureServer/4/query` · passed 3/3 live tests, ~428 ms

Official city boundaries of the incorporated cities & town within the six-county SACOG region. County Boundaries based on Parcel and County Boundary Data from the individual Counties within the SACOG Region. Updated November 2026 This layer has the City Boundaries carved out of the County boundaries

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
  "action": "government.usgis_services_sacog_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Existing Broadband Data (services.sacog.org)

`government.usgis_services_sacog_top3.get` · `GET /services/Broadband/Existing_Broadband_Data/FeatureServer/1/query` · passed 3/3 live tests, ~118 ms

Shows the proposed statewide open-access middle-mile broadband network – October 20, 2023 version. Current version of the proposed locations is available at https://middle-mile-broadband-initiative.cdt.ca.gov/ Shows the range of the number of unserved mass market locations lacking access to wirelin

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
  "action": "government.usgis_services_sacog_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.sacog.org.

