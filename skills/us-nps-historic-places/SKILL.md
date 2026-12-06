# National Register of Historic Places (US National Park Service)

Find places listed on the US National Register of Historic Places by state, county, city or name.

- **Category:** government
- **Website:** https://www.nps.gov/subjects/nationalregister/data-downloads.htm
- **API:** https://mapservices.nps.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find listed historic places

`government.us_nps_historic_plac_history.get` · `GET /arcgis/rest/services/cultural_resources/nrhp_locations/MapServer/0/query` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STATE='VERMONT' AND City='Burlington'"` |
| `outFields` | yes | string | `"RESNAME,Address,City,County,STATE,NRIS_Refnum"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_nps_historic_plac_history.get",
  "inputs": {
    "where": "STATE='VERMONT' AND City='Burlington'",
    "outFields": "RESNAME,Address,City,County,STATE,NRIS_Refnum",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.nps.gov.
Forms found: 4 (4 search).

