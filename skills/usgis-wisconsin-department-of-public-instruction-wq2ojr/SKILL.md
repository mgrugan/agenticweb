# Wisconsin Department of Public Instruction

Public records and map data published by Wisconsin Department of Public Instruction in the United States: WI Technical College Regions 2017, Wisconsin CESAs 2018, AmericanIndianNationsofWisconsin.

- **Category:** government
- **Website:** https://services9.arcgis.com/WQ2oJRasbnrrPoYF/arcgis/rest/services
- **API:** https://services9.arcgis.com/WQ2oJRasbnrrPoYF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Department of Public Instru…

`government.usgis_wisconsin_depa_services.list` · `GET /services` · passed 3/3 live tests, ~119 ms

List the map data services published by Wisconsin Department of Public Instruction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wisconsin_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/WI_Technical_College_Regions_2017/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Wisconsin_CESAs_2018/FeatureServer/0/query`: failed live test: site returned an error
- `/services/AmericanIndianNationsofWisconsin/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

