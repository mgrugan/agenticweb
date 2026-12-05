# NCATS Global Substance Registration System

Search the FDA/NIH registry of substances in medicines (names, UNII codes, structures, relationships).

- **Category:** health
- **Website:** https://gsrs.ncats.nih.gov/#/api
- **API:** https://gsrs.ncats.nih.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search substances by name or code

`health.us_ncats_substance_r_substances.search` · `GET /api/v1/substances/search` · passed 3/3 live tests, ~310 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"aspirin"` |
| `top` | yes | integer | `1` |
| `skip` | no | integer |  |

Example:

```json
{
  "action": "health.us_ncats_substance_r_substances.search",
  "inputs": {
    "q": "aspirin",
    "top": 1
  }
}
```

## Site map

Crawled 1 page(s) on https://gsrs.ncats.nih.gov.

