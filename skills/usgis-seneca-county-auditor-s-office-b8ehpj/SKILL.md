# Seneca County Auditor's Office

Public records and map data published by Seneca County Auditor's Office in the United States: Seneca County Parcels, Tax Mailing Address, 2026 Current Addresses.

- **Category:** government
- **Website:** https://services.arcgis.com/b8eHPJ5KRnX3dHNa/arcgis/rest/services
- **API:** https://services.arcgis.com/b8eHPJ5KRnX3dHNa/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Seneca County Auditor's Office

`government.usgis_seneca_county_services.list` · `GET /services` · passed 3/3 live tests, ~226 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_seneca_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Mailing Address (Seneca County Auditor's Office)

`government.usgis_seneca_county_top2.get` · `GET /services/Tax_Mailing_Address/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

Tax Mailing Address, published by Seneca County Auditor's Office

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
  "action": "government.usgis_seneca_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2026 Current Addresses (Seneca County Auditor's Office)

`government.usgis_seneca_county_top3.get` · `GET /services/2026_Current_Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

The 2026 Current Addresses dataset provides current address information for use in GIS mapping, addressing, public safety, emergency response, and related applications. The dataset was remediated by DataMark in 2026 to improve data quality, consistency, and standardization. The dataset is compliant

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
  "action": "government.usgis_seneca_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Seneca_County_Parcels/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

