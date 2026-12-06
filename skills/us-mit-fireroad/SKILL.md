# FireRoad (MIT subject catalogue)

Look up MIT subjects: search the catalogue by keyword and get titles, units, prerequisites, terms offered and student ratings.

- **Category:** education
- **Website:** https://fireroad.mit.edu/reference/
- **API:** https://fireroad.mit.edu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search MIT subjects by keyword or subject number

`education.us_mit_fireroad_courses.search` · `GET /courses/search/{query}` · passed 3/3 live tests, ~262 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"calculus"` |

Example:

```json
{
  "action": "education.us_mit_fireroad_courses.search",
  "inputs": {
    "query": "calculus"
  }
}
```

## Site map

Crawled 3 page(s) on https://fireroad.mit.edu.

