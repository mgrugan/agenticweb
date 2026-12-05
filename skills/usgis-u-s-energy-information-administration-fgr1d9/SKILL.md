# U.S. Energy Information Administration

Public records and map data published by U.S. Energy Information Administration in the United States: Tight Oil and Shale Gas Plays, Natural Gas Storage Regions, Petroleum Administration for Defense Districts (PADD).

- **Category:** government
- **Website:** https://services7.arcgis.com/FGr1D95XCGALKXqM/arcgis/rest/services
- **API:** https://services7.arcgis.com/FGr1D95XCGALKXqM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Energy Information Administration

`government.usgis_u_s_energy_inf_services.list` · `GET /services` · passed 3/3 live tests, ~887 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_energy_inf_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Petroleum Administration for Defense Districts (PADD) (U.S. Energy Informatio…

`government.usgis_u_s_energy_inf_top3.get` · `GET /services/PADD_EIA/FeatureServer/1/query` · passed 3/3 live tests, ~96 ms

A geographic aggregation of the 50 States and the District of Columbia into five Petroleum Administration for Defense Districts.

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
  "action": "government.usgis_u_s_energy_inf_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/TightOil_ShaleGas_Plays_Lower48_EIA/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Natural_Gas_Storage_Regions/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

