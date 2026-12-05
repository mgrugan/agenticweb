# Federal Communications Commission (FCC)

Public records and map data published by Federal Communications Commission (FCC) in the United States: HIFLD Cellular Towers, Missouri State Boundary, TranxComm Lines MO.

- **Category:** government
- **Website:** https://services4.arcgis.com/hbMopwJAro3Is4Ek/arcgis/rest/services
- **API:** https://services4.arcgis.com/hbMopwJAro3Is4Ek/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Communications Commission (FCC)

`government.usgis_federal_commun_services.list` · `GET /services` · passed 3/3 live tests, ~217 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_federal_commun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TranxComm Lines MO (Federal Communications Commission (FCC))

`government.usgis_federal_commun_top3.get` · `GET /services/TranxComm_Lines_MO/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

The network of electrical transmission lines that run through the state of Missouri. The dataset was sourced from the HIFLD and has been clipped to Missouri's state boundaries to show only the transmission lines within the state. The map provides a visual reference of the state's electric transmissi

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
  "action": "government.usgis_federal_commun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services4.arcgis.com.

## Not used

- `/services/Missouri_Cellular_Towers/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Missouri_State_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

