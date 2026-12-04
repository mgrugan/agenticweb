# DEV Community

Recommends resources like articles or users to a user using ChatGP.

- **Category:** web
- **Website:** https://dev.to
- **API:** https://dev.to
- **robots.txt:** 16 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a list of filtered articles

`web.dev_to_openapi_yml_search.search` · `GET /api/articles/search` · passed 3/3 live tests, ~708 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `page` | no | integer |  |
| `per_page` | no | integer | `60` |
| `top` | no | string |  |

Example:

```json
{
  "action": "web.dev_to_openapi_yml_search.search",
  "inputs": {
    "per_page": 60
  }
}
```

## Site map

Crawled 3 page(s) on https://dev.to.
Forms found: 10 (3 search).
OpenSearch: https://dev.to/open-search.xml
Publishes llms.txt.

