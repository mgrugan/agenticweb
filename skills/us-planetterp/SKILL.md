# PlanetTerp (UMD course grades and reviews)

See average grades, professors and student reviews for University of Maryland courses, useful for showing students how real US college courses are graded.

- **Category:** education
- **Website:** https://planetterp.com/api/
- **API:** https://planetterp.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Average GPA, professors and description for a course

`education.us_planetterp_courses.get` · `GET /api/v1/course` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"MATH140"` |

Example:

```json
{
  "action": "education.us_planetterp_courses.get",
  "inputs": {
    "name": "MATH140"
  }
}
```

### List courses in a department with average GPA

`education.us_planetterp_courses.list` · `GET /api/v1/courses` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `department` | yes | string | `"MATH"` |
| `limit` | no | integer | `5` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "education.us_planetterp_courses.list",
  "inputs": {
    "department": "MATH",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://planetterp.com.

