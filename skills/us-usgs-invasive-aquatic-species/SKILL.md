# USGS Nonindigenous Aquatic Species

Look up non-native water plants and animals in the United States, such as zebra mussels and Asian carp, in the US Geological Survey's database.

- **Category:** science
- **Website:** https://nas.er.usgs.gov/api/documentation.aspx
- **API:** https://nas.er.usgs.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search non-native aquatic species by genus or common name

`science.us_usgs_invasive_aqu_biodiversity.get` · `GET /api/v2/species/search` · passed 3/3 live tests, ~275 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `genus` | yes | string | `"Dreissena"` |
| `species` | no | string |  |

Example:

```json
{
  "action": "science.us_usgs_invasive_aqu_biodiversity.get",
  "inputs": {
    "genus": "Dreissena"
  }
}
```

## Site map

Crawled 3 page(s) on https://nas.er.usgs.gov.
Forms found: 6 (3 search).

