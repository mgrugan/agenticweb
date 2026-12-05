# City of Scottsdale GIS

Public records and map data published by City of Scottsdale GIS in the United States: City Limits, Police Calls for Service.

- **Category:** government
- **Website:** https://maps.scottsdaleaz.gov/arcgis/rest/services
- **API:** https://maps.scottsdaleaz.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Scottsdale GIS

`government.usgis_maps_scottsdal_services.list` · `GET /services` · passed 3/3 live tests, ~85 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_scottsdal_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.scottsdaleaz.gov.

## Not used

- `/services/OpenData/MapServer/0/query`: failed live test: site returned an error
- `/services/OpenData_Tabular/MapServer/0/query`: failed live test: site returned an error

