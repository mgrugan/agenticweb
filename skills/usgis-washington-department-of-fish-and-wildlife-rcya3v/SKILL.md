# Washington Department of Fish and Wildlife

Public records and map data published by Washington Department of Fish and Wildlife in the United States: 2019 Rx Fire Units For Web, WildConflict IncidentReport Staff 2010to2016 PublicView, CWD IRA and TRZ.

- **Category:** government
- **Website:** https://services.arcgis.com/rcya3vExsaVBGUDp/arcgis/rest/services
- **API:** https://services.arcgis.com/rcya3vExsaVBGUDp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington Department of Fish and Wil…

`government.usgis_washington_dep_services.list` · `GET /services` · passed 3/3 live tests, ~925 ms

List the map data services published by Washington Department of Fish and Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WildConflict IncidentReport Staff 2010to2016 PublicView (Washington Departmen…

`government.usgis_washington_dep_top2.get` · `GET /services/WildConflict_IncidentReport_Staff_2010to2016_PublicView/FeatureServer/0/query` · passed 3/3 live tests, ~202 ms

WildlifeConflict_IncidentReport_Staff_Historic_pre20161017DataOnly_PublicView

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
  "action": "government.usgis_washington_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/2019_Rx_Fire_Units_For_Web/FeatureServer/0/query`: failed live test: site returned an error
- `/services/CWD_IRA_and_TRZ/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

