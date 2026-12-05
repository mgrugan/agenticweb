# gisportalapps.sha.maryland.gov

Public records and map data published by gisportalapps.sha.maryland.gov in the United States: Maryland Traffic Signals, MDOT SHA OHD Drainage Investigations.

- **Category:** government
- **Website:** https://gisportalapps.sha.maryland.gov/arcgis/rest/services
- **API:** https://gisportalapps.sha.maryland.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisportalapps.sha.maryland.gov

`government.usgis_gisportalapps_services.list` · `GET /services` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisportalapps_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisportalapps.sha.maryland.gov.

## Not used

- `/services/UtilitiesCommunication/TrafficSignals_Maryland_MDOTSHA/MapServer/0/query`: failed live test: site returned an error
- `/services/DMApp/DMApp_DI_Points/MapServer/0/query`: failed live test: site returned an error

