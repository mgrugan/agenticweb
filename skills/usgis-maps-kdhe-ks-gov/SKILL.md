# KDHE - Bureau of Remediation

Public records and map data published by KDHE - Bureau of Remediation in the United States: KDHE Environmental Use Control (EUC) Sites, KDHE Reported Spills, Radon Technician Public.

- **Category:** government
- **Website:** https://maps.kdhe.ks.gov/kdhe_doe/rest/services
- **API:** https://maps.kdhe.ks.gov/kdhe_doe/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by KDHE - Bureau of Remediation

`government.usgis_maps_kdhe_ks_services.list` · `GET /services` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_kdhe_ks_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### KDHE Environmental Use Control (EUC) Sites (KDHE - Bureau of Remediation)

`government.usgis_maps_kdhe_ks_top1.get` · `GET /services/BER/ISL_DASC/FeatureServer/0/query` · passed 3/3 live tests, ~1170 ms

This data is updated nightly. Kansas Department of Health and Environment (KDHE) Bureau of Remediation (BER) manages environmental contamination through pollution source control, containment, or remedial action. These sites are listed in the "Identified Sites List". Some facilities on the ISL have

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
  "action": "government.usgis_maps_kdhe_ks_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### KDHE Reported Spills (KDHE - Bureau of Remediation)

`government.usgis_maps_kdhe_ks_top2.get` · `GET /services/BER/Spills_DASC/FeatureServer/0/query` · passed 3/3 live tests, ~682 ms

This data represents KDHE's response to Spill incidents. Data is updated NIGHTLY (disregard the ArcGIS Online dates). The KDHE Spills Program works directly with Kansas entities to ensure compliance with KS and EPA environmental regulations or laws. These regulations are in place to protect your hea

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
  "action": "government.usgis_maps_kdhe_ks_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Radon Technician Public (KDHE - Bureau of Remediation)

`government.usgis_maps_kdhe_ks_top3.get` · `GET /services/RADIATION/Radon_Technician_Public/MapServer/0/query` · passed 3/3 live tests, ~1114 ms

Location of KDHE Certified Radon Technicians. Service used in the Public Web Map to help locate Radon Technicians in your area to perform radon testing or mitigation work.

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
  "action": "government.usgis_maps_kdhe_ks_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.kdhe.ks.gov.

