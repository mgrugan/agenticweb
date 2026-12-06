# UBC Grades (University of British Columbia)

See the grade distribution, average and instructor for any University of British Columbia course section in a past session.

- **Category:** education
- **Website:** https://ubcgrades.com/api-reference/v3
- **API:** https://ubcgrades.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Grade distributions for a course at UBC Vancouver in the 2022 winter session

`education.ca_ubc_grades_courses.get` · `GET /api/v3/grades/UBCV/2022W/{subject}/{course}` · passed 3/3 live tests, ~266 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `subject` | yes | string | `"CPSC"` |
| `course` | yes | string | `"110"` |

Example:

```json
{
  "action": "education.ca_ubc_grades_courses.get",
  "inputs": {
    "subject": "CPSC",
    "course": "110"
  }
}
```

## Site map

Crawled 3 page(s) on https://ubcgrades.com.
Forms found: 6 (0 search).

