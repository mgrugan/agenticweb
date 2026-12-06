# NUSMods (National University of Singapore modules)

Get the details of any National University of Singapore module: description, credits, prerequisites, workload and timetable.

- **Category:** education
- **Website:** https://api.nusmods.com/v2/
- **API:** https://api.nusmods.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one module for an academic year

`education.sg_nusmods_courses.get` · `GET /v2/{acadYear}/modules/{moduleFile}` · passed 3/3 live tests, ~301 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `acadYear` | yes | string | `"2024-2025"` |
| `moduleFile` | yes | string | `"CS1010.json"` |

Example:

```json
{
  "action": "education.sg_nusmods_courses.get",
  "inputs": {
    "acadYear": "2024-2025",
    "moduleFile": "CS1010.json"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.nusmods.com.

