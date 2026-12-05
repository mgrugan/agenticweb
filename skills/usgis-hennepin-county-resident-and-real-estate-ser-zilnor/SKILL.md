# Hennepin County Resident and Real Estate Services Survey Division

Public records and map data published by Hennepin County Resident and Real Estate Services Survey Division in the United States: Hennepin Municipalities, CoolingOptionsUpdate2020, Hennepin County COVID19 Viewer Map v2 WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/ziLNoRgqnICUM0q1/arcgis/rest/services
- **API:** https://services1.arcgis.com/ziLNoRgqnICUM0q1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Hennepin County Resident and Real Est…

`government.usgis_hennepin_count_services.list` · `GET /services` · passed 3/3 live tests, ~314 ms

List the map data services published by Hennepin County Resident and Real Estate Services Survey Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_hennepin_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hennepin County COVID19 Viewer Map v2 WFL1 (Hennepin County Resident and Real…

`government.usgis_hennepin_count_top3.get` · `GET /services/Hennepin_County_COVID19_Viewer_Map_v2_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~202 ms

Map for public app.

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
  "action": "government.usgis_hennepin_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Hennepin_Municipalities/FeatureServer/0/query`: failed live test: site returned an error
- `/services/CoolingOptionsUpdate2020/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

