# Fayetteville Police Department

Public records and map data published by Fayetteville Police Department in the United States: Arrests, Code Enforcement - Data, 500 Year Floodplain.

- **Category:** government
- **Website:** https://gismaps.fayettevillenc.gov/cofopendatagis/rest/services
- **API:** https://gismaps.fayettevillenc.gov/cofopendatagis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Fayetteville Police Department

`government.usgis_gismaps_fayett_services.list` · `GET /services` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gismaps_fayett_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Code Enforcement - Data (Fayetteville Police Department)

`government.usgis_gismaps_fayett_top2.get` · `GET /services/DevelopmentServices/CodeEnforcement/MapServer/0/query` · passed 3/3 live tests, ~164 ms

This is Code Enforcement data for Fayetteville, NC. This data handles the code enforcement items and review of all residential and commercial projects. Some of which include building structures, fences, parking as well as other information.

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
  "action": "government.usgis_gismaps_fayett_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gismaps.fayettevillenc.gov.

## Not used

- `/services/Police/Arrests/MapServer/0/query`: failed live test: site returned an error
- `/services/EmergencyServices/Floodplains/MapServer/0/query`: failed live test: site returned an error

