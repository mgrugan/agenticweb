# GeoGebra Classroom Resources

Search free interactive maths activities and applets made with GeoGebra, by topic.

- **Category:** education
- **Website:** https://www.geogebra.org/materials
- **API:** https://api.geogebra.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search interactive maths activities

`education.geogebra_materials_maths.search` · `GET /v1.0/search/applets` · passed 3/3 live tests, ~247 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"triangle"` |
| `size` | yes | integer | `5` |

Example:

```json
{
  "action": "education.geogebra_materials_maths.search",
  "inputs": {
    "query": "triangle",
    "size": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.geogebra.org.
Forms found: 1 (0 search).

