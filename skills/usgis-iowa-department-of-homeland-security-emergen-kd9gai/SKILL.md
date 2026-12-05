# Iowa Department of Homeland Security & Emergency Management

Public records and map data published by Iowa Department of Homeland Security & Emergency Management in the United States: Bedrock Geology, GeoSam, depth to bedrock.

- **Category:** government
- **Website:** https://services3.arcgis.com/kd9gaiUExYqUbnoq/arcgis/rest/services
- **API:** https://services3.arcgis.com/kd9gaiUExYqUbnoq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa Department of Homeland Security …

`government.usgis_iowa_departmen_services.list` · `GET /services` · passed 3/3 live tests, ~399 ms

List the map data services published by Iowa Department of Homeland Security & Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_iowa_departmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Bedrock_Geology/FeatureServer/0/query`: failed live test: site returned an error
- `/services/GeoSam/FeatureServer/0/query`: failed live test: site returned an error
- `/services/depth_to_bedrock/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

