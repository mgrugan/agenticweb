# AASHTO and the Georgia Department of Transportation

Public records and map data published by AASHTO and the Georgia Department of Transportation in the United States: Directions from Oregon Convention Center to the Punch Bowl Social, GIS T 2024 Attendees, GIST 2024 Atlanta.

- **Category:** government
- **Website:** https://services1.arcgis.com/kXwiw3jBrZrzmx4b/arcgis/rest/services
- **API:** https://services1.arcgis.com/kXwiw3jBrZrzmx4b/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by AASHTO and the Georgia Department of …

`government.usgis_aashto_and_the_services.list` · `GET /services` · passed 3/3 live tests, ~747 ms

List the map data services published by AASHTO and the Georgia Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_aashto_and_the_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GIS T 2024 Attendees (AASHTO and the Georgia Department of Transportation)

`government.usgis_aashto_and_the_top2.get` · `GET /services/GIS_T_2024_Attendees/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

This data highlights Registered Attendees for the AASHTO 2024 GIS for Transportation Symposium taking place in Atlanta, GA from April 2-5, 2024 hosted by the Georgia Department of Transportation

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
  "action": "government.usgis_aashto_and_the_top2.get",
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

- `/services/Directions_from_Oregon_Convention_Center_to_the_Punch_Bowl_Social/FeatureServer/0/query`: failed live test: site returned an error
- `/services/GIST_2024_Atlanta/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

