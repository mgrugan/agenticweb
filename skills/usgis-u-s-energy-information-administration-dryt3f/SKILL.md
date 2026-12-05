# U.S. Energy Information Administration

Public records and map data published by U.S. Energy Information Administration in the United States: Total Campus Data, Carthage College Covid Resources, Accessible Parking in Georgetown Texas WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/DRYt3fps0uMvIxeE/arcgis/rest/services
- **API:** https://services1.arcgis.com/DRYt3fps0uMvIxeE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Energy Information Administration

`government.usgis_u_s_energy_inf_services.list` · `GET /services` · passed 3/3 live tests, ~1599 ms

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

### Accessible Parking in Georgetown Texas WFL1 (U.S. Energy Information Administ…

`government.usgis_u_s_energy_inf_top3.get` · `GET /services/Accessible_Parking_in_Georgetown_Texas_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~324 ms

Map showing parking lots in Georgetown, Texas, and their compliance Gap to ADA parking standards. Includes lot locations, parking spot counts, and accessible parking locations and types.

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

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Total_Campus_Data/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Carthage_College_Entryways/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

