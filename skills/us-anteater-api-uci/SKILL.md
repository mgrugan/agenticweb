# Anteater API (UC Irvine courses)

Open data on University of California, Irvine courses: titles, descriptions, units, prerequisites and general-education categories by department.

- **Category:** education
- **Website:** https://docs.anteaterapi.com
- **API:** https://anteaterapi.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List UC Irvine courses in a department

`education.us_anteater_api_uci_courses.list` · `GET /v2/rest/courses` · passed 3/3 live tests, ~314 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `department` | yes | string | `"MATH"` |
| `take` | yes | integer | `5` |
| `skip` | no | integer |  |

Example:

```json
{
  "action": "education.us_anteater_api_uci_courses.list",
  "inputs": {
    "department": "MATH",
    "take": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://docs.anteaterapi.com.

