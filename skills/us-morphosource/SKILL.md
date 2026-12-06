# MorphoSource (3D scans of museum specimens)

Search thousands of 3D scans of fossils, skulls, bones and other museum specimens that students can view and study, hosted by Duke University.

- **Category:** science
- **Website:** https://www.morphosource.org/api/docs
- **API:** https://www.morphosource.org
- **robots.txt:** blocks automated agents
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search 3D specimen scans by keyword

`science.us_morphosource_n3d.search` · `GET /api/media` · passed 3/3 live tests, ~396 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"skull"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "science.us_morphosource_n3d.search",
  "inputs": {
    "q": "skull",
    "per_page": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.morphosource.org.
Publishes llms.txt.

