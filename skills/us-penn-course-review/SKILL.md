# Penn Courses (University of Pennsylvania catalogue)

Search the current University of Pennsylvania course catalogue by keyword or department code, with titles, descriptions, credits and quality and difficulty ratings.

- **Category:** education
- **Website:** https://penncoursereview.com/api/documentation/
- **API:** https://penncoursereview.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search this semester's Penn courses

`education.us_penn_course_revie_courses.search` · `GET /api/base/current/search/courses/` · passed 3/3 live tests, ~148 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"CIS-1"` |

Example:

```json
{
  "action": "education.us_penn_course_revie_courses.search",
  "inputs": {
    "search": "CIS-1"
  }
}
```

## Site map

Crawled 1 page(s) on https://penncoursereview.com.

