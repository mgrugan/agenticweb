# Municipality of Clarington Planning and Development Services

Public records and map data published by Municipality of Clarington Planning and Development Services in the United States: Planning Inquiry Dashboard Additions, Clarington Zoning ByLaw 84 63 publicview, Clarington Zoning ByLaws 2005 109 publicview.

- **Category:** government
- **Website:** https://services6.arcgis.com/rtNHzl5XDmZaetYm/arcgis/rest/services
- **API:** https://services6.arcgis.com/rtNHzl5XDmZaetYm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Municipality of Clarington Planning a…

`government.usgis_municipality_o_services.list` · `GET /services` · passed 3/3 live tests, ~235 ms

List the map data services published by Municipality of Clarington Planning and Development Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_municipality_o_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Clarington Zoning ByLaw 84 63 publicview (Municipality of Clarington Planning…

`government.usgis_municipality_o_top2.get` · `GET /services/Clarington_Zoning_ByLaw_84_63_publicview/FeatureServer/0/query` · passed 3/3 live tests, ~788 ms

Clarington's Zoning By-laws implement the policies of the Official Plan and allow for its day-to-day administration by overseeing things like: Land uses (retail stores, factories, residential homes, etc.), the location of buildings, building size and height, building design, other provisions which r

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
  "action": "government.usgis_municipality_o_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Clarington Zoning ByLaws 2005 109 publicview (Municipality of Clarington Plan…

`government.usgis_municipality_o_top3.get` · `GET /services/Clarington_Zoning_ByLaws_2005_103_publicview/FeatureServer/0/query` · passed 3/3 live tests, ~141 ms

Clarington's Zoning By-laws implement the policies of the Official Plan and allow for its day-to-day administration by overseeing things like: Land uses (retail stores, factories, residential homes, etc.), the location of buildings, building size and height, building design, other provisions which r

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
  "action": "government.usgis_municipality_o_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/survey123_817daab662ad49159024b19a3dbc959f/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

