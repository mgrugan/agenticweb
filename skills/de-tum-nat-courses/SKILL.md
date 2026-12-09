# TUM School of Natural Sciences Course

Search the courses of the Technical University of Munich, with titles in German and English, weekly hours, type and semester.

- **Category:** education
- **Website:** https://api.srv.nat.tum.de/docs
- **API:** https://api.srv.nat.tum.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List or search TUM courses

`education.de_tum_nat_courses_courses.search` · `GET /api/v1/course` · passed 3/3 live tests, ~583 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |
| `offset` | no | integer |  |
| `q` | no | string |  |

Example:

```json
{
  "action": "education.de_tum_nat_courses_courses.search",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://api.srv.nat.tum.de.
Forms found: 3 (0 search).

