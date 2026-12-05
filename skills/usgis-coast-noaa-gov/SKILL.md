# U.S. Coast Guard

Public records and map data published by U.S. Coast Guard in the United States: Lightering Zones, Offshore Wind Turbines, Offshore Mean Annual Wind Speed 90 Meters.

- **Category:** government
- **Website:** https://coast.noaa.gov/arcgis/rest/services
- **API:** https://coast.noaa.gov/arcgis/rest
- **robots.txt:** 29 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Coast Guard

`government.usgis_coast_noaa_services.list` · `GET /services` · passed 3/3 live tests, ~411 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_coast_noaa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lightering Zones (U.S. Coast Guard)

`government.usgis_coast_noaa_top1.get` · `GET /services/Hosted/LighteringZones/FeatureServer/0/query` · passed 3/3 live tests, ~571 ms

Lightering is the process of transferring oil between vessels or to an offshore offloading and temporary storage facility; lightering zones are the areas where these transfers are designated (allowed or prohibited).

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
  "action": "government.usgis_coast_noaa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Offshore Wind Turbines (U.S. Coast Guard)

`government.usgis_coast_noaa_top2.get` · `GET /services/Hosted/OffshoreWindTurbines/FeatureServer/0/query` · passed 3/3 live tests, ~390 ms

A wind turbine converts wind energy into electricity by using aerodynamic force from the rotor blades.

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
  "action": "government.usgis_coast_noaa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Offshore Mean Annual Wind Speed 90 Meters (U.S. Coast Guard)

`government.usgis_coast_noaa_top3.get` · `GET /services/Hosted/OffshoreMeanAnnualWindSpeed90m/FeatureServer/10/query` · passed 3/3 live tests, ~53 ms

These data represent the predicted mean annual wind speeds at 90-meter height, which are important for assessing the viability of building offshore wind farms.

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
  "action": "government.usgis_coast_noaa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://coast.noaa.gov.

