# king county

Public records and map data published by king county in the United States: PartnersAndConnectionsForWebApp, Hawaii and US Territories Treatments Updated 12 6.

- **Category:** government
- **Website:** https://services8.arcgis.com/uICjFxc3qeyRXs4o/arcgis/rest/services
- **API:** https://services8.arcgis.com/uICjFxc3qeyRXs4o/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by king county

`government.usgis_king_county_ui_services.list` · `GET /services` · passed 3/3 live tests, ~418 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_king_county_ui_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PartnersAndConnectionsForWebApp (king county)

`government.usgis_king_county_ui_top1.get` · `GET /services/PartnersAndConnectionsForWebApp/FeatureServer/0/query` · passed 3/3 live tests, ~175 ms

UIHI Indigenous Food and Plants Partners and Connections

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
  "action": "government.usgis_king_county_ui_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by king county

`government.usgis_king_county_ui_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~120 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PartnersAndConnectionsForWebApp"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_king_county_ui_rows.get",
  "inputs": {
    "service": "PartnersAndConnectionsForWebApp",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/Hawaii_and_US_Territories_Treatments_Updated_12_6/FeatureServer/0/query`: failed live test: site returned an error

