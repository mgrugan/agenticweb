# umd.io (University of Maryland courses)

Open data on University of Maryland courses: search the catalogue by department and get a course's description, credits, grading and prerequisites.

- **Category:** education
- **Website:** https://beta.umd.io
- **API:** https://api.umd.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List University of Maryland courses, optionally for one department

`education.us_umd_courses.list` · `GET /v1/courses` · passed 3/3 live tests, ~581 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |
| `dept_id` | no | string |  |

Example:

```json
{
  "action": "education.us_umd_courses.list",
  "inputs": {
    "per_page": 5
  }
}
```

### Get one University of Maryland course

`education.us_umd_courses.get` · `GET /v1/courses/{courseId}` · passed 3/3 live tests, ~481 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `courseId` | yes | string | `"MATH140"` |

Example:

```json
{
  "action": "education.us_umd_courses.get",
  "inputs": {
    "courseId": "MATH140"
  }
}
```

## Site map

Crawled 3 page(s) on https://beta.umd.io.

