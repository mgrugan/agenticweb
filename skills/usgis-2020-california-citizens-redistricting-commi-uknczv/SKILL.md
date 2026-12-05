# 2020 California Citizens Redistricting Commission (CRC)

Public records and map data published by 2020 California Citizens Redistricting Commission (CRC) in the United States: CA EVACUATIONS, Child Support Services Offices, California County Boundaries and Identifiers.

- **Category:** government
- **Website:** https://services3.arcgis.com/uknczv4rpevve42E/arcgis/rest/services
- **API:** https://services3.arcgis.com/uknczv4rpevve42E/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by 2020 California Citizens Redistrictin…

`government.usgis_2020_californi_services.list` · `GET /services` · passed 3/3 live tests, ~842 ms

List the map data services published by 2020 California Citizens Redistricting Commission (CRC)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_2020_californi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Child Support Services Offices (2020 California Citizens Redistricting Commis…

`government.usgis_2020_californi_top2.get` · `GET /services/Child_Support_Services_Offices/FeatureServer/0/query` · passed 3/3 live tests, ~156 ms

California Child Support Services Offices and links to the webpages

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
  "action": "government.usgis_2020_californi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California County Boundaries and Identifiers (2020 California Citizens Redist…

`government.usgis_2020_californi_top3.get` · `GET /services/California_County_Boundaries_and_Identifiers_Blue_Version_view/FeatureServer/1/query` · passed 3/3 live tests, ~250 ms

County boundaries along with third party identifiers used to join in external data. Boundaries are from the the California Department of Tax and Fee Administration (CDTFA), which receives updates from Local Agency Formation Commissions and other local authorities. Identifiers are joined in from the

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
  "action": "government.usgis_2020_californi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/CA_EVACUATIONS_PROD/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

