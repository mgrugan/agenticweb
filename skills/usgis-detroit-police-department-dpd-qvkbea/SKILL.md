# Detroit Police Department (DPD)

Public records and map data published by Detroit Police Department (DPD) in the United States: Parcels (Current), Current Detroit City Council Districts, City of Detroit Boundary.

- **Category:** government
- **Website:** https://services2.arcgis.com/qvkbeam7Wirps6zC/arcgis/rest/services
- **API:** https://services2.arcgis.com/qvkbeam7Wirps6zC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Detroit Police Department (DPD)

`government.usgis_detroit_police_services.list` · `GET /services` · passed 3/3 live tests, ~2656 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_detroit_police_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/parcel_file_current/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Council_Districts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/City_of_Detroit_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

