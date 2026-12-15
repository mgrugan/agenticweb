# MIT Learn (MIT OpenCourseWare and open courses)

Search MIT's free learning materials, including OpenCourseWare courses, MITx courses, videos and podcasts, with topics, departments, level and links.

- **Category:** education
- **Website:** https://learn.mit.edu
- **API:** https://api.learn.mit.edu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List MIT courses

`education.us_mit_learn_courses.list` · `GET /api/v1/courses/` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "education.us_mit_learn_courses.list",
  "inputs": {
    "limit": 5
  }
}
```

### Search MIT courses and learning resources by keyword

`education.us_mit_learn_courses.search` · `GET /api/v1/learning_resources_search/` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"calculus"` |
| `limit` | no | integer | `5` |
| `offset` | no | integer |  |
| `resource_type` | no | string |  |
| `free` | no | boolean |  |

Example:

```json
{
  "action": "education.us_mit_learn_courses.search",
  "inputs": {
    "q": "calculus",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://learn.mit.edu.

