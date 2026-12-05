# Will County GIS

Public records and map data published by Will County GIS in the United States: Will County Boundary, C19 Illinois Counties IDPH old, C19 Case by ZIP IL.

- **Category:** government
- **Website:** https://services.arcgis.com/fGsbyIOAuxHnF97m/arcgis/rest/services
- **API:** https://services.arcgis.com/fGsbyIOAuxHnF97m/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Will County GIS

`government.usgis_will_county_gi_services.list` · `GET /services` · passed 3/3 live tests, ~788 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_will_county_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### C19 Case by ZIP IL (Will County GIS)

`government.usgis_will_county_gi_top3.get` · `GET /services/C19_Case_by_ZIP_IL/FeatureServer/0/query` · passed 3/3 live tests, ~181 ms

C19 Case by ZIP _IL_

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
  "action": "government.usgis_will_county_gi_top3.get",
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

- `/services/Will_County_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/C19_Illinois_Counties_IDPH/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

