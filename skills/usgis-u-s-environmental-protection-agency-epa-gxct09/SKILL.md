# U.S. Environmental Protection Agency (EPA)

Public records and map data published by U.S. Environmental Protection Agency (EPA) in the United States: Health burdens: Elevated blood lead levels in children (counties), BLM Sagegrouse Habitat, Drinking water: Public water systems (PWS) with SDWA violations, las….

- **Category:** government
- **Website:** https://services7.arcgis.com/GxCt09SnYnUYb8kb/arcgis/rest/services
- **API:** https://services7.arcgis.com/GxCt09SnYnUYb8kb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Environmental Protection Agency …

`government.usgis_u_s_environmen_services.list` · `GET /services` · passed 3/3 live tests, ~985 ms

List the map data services published by U.S. Environmental Protection Agency (EPA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_environmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Health burdens: Elevated blood lead levels in children (counties) (U.S. Envir…

`government.usgis_u_s_environmen_top1.get` · `GET /services/Elevated_blood_lead_levels_in_children/FeatureServer/123/query` · passed 3/3 live tests, ~110 ms

This feature layer presents county-level data for states that have publicly reported blood lead testing data for children less than 72 months (6 years) of age using the CDC’s 3.5 µg/dL screening level as a reporting threshold (for years 2022 and/or 2023). The layer contains data for total population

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
  "action": "government.usgis_u_s_environmen_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BLM Sagegrouse Habitat (U.S. Environmental Protection Agency (EPA))

`government.usgis_u_s_environmen_top2.get` · `GET /services/BLM_Sagegrouse_Habitat/FeatureServer/21/query` · passed 3/3 live tests, ~189 ms

NOTE: Previously published data inlcuded incorrect HiLine GHMA data. HiLine GHMA was reverted back to the original 2015 data, as an update was submitted in 2022 in error and should NOT be used (per HiLine EIS, Dec 2022) Previous versions of this sage-grouse habitat management area dataset included h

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
  "action": "government.usgis_u_s_environmen_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Drinking water: Public water systems (PWS) with SDWA violations, last 3 years…

`government.usgis_u_s_environmen_top3.get` · `GET /services/Water_systems_SDWA_viols_07_31_2026/FeatureServer/269/query` · passed 3/3 live tests, ~95 ms

This feature layer contains data on public water systems (PWS) with violations of the Safe Drinking Water Act (SDWA) during the last 12 quarters (3 years) prior to the date of download of the data for inclusion in the CHA. The date of the most recent update is displayed with the data records. Violat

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
  "action": "government.usgis_u_s_environmen_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Environmental Protection Agenc…

`government.usgis_u_s_environmen_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by U.S. Environmental Protection Agency (EPA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Elevated_blood_lead_levels_in_children"` |
| `layer` | yes | integer | `123` |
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
  "action": "government.usgis_u_s_environmen_rows.get",
  "inputs": {
    "service": "Elevated_blood_lead_levels_in_children",
    "layer": 123,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

