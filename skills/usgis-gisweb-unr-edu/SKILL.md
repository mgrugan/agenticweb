# USGS

Public records and map data published by USGS in the United States: Index: 1:24,000 Topo, Geologic Map of Nevada - Data Series 249, Nevada 500K Geology: Contacts.

- **Category:** government
- **Website:** https://gisweb.unr.edu/nbmg/rest/services
- **API:** https://gisweb.unr.edu/nbmg/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USGS

`government.usgis_gisweb_unr_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisweb_unr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Geologic Map of Nevada - Data Series 249 (USGS)

`government.usgis_gisweb_unr_top2.get` · `GET /services/Geology/GeologicTerraneCache/MapServer/0/query` · passed 3/3 live tests, ~584 ms

Cashed service of the Geologic Map of Nevada, USGS Data Series 249: https://pubs.usgs.gov/ds/2007/249/ Suggested citation:Crafford, A.E.J., 2007, Geologic Map of Nevada: U.S. Geological Survey Data Series 249, 1 CD-ROM, 46 p., 1 plate.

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
  "action": "government.usgis_gisweb_unr_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Nevada 500K Geology: Contacts (USGS)

`government.usgis_gisweb_unr_top3.get` · `GET /services/Geology/NV_500k_Geology/MapServer/0/query` · passed 3/3 live tests, ~75 ms

Contacts from Stewart and Carlson's 1:500,000 scale Geologic map of Nevada.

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
  "action": "government.usgis_gisweb_unr_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisweb.unr.edu.

## Not used

- `/services/Indexes/24K_TopoIndex/MapServer/0/query`: failed live test: site returned an error

