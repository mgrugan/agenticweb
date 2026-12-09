# Ohio State University Class Search

Search Ohio State University's class schedule by keyword and get course titles, descriptions, subjects, catalogue numbers and sections.

- **Category:** education
- **Website:** https://classes.osu.edu
- **API:** https://content.osu.edu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Ohio State classes by keyword

`education.us_ohio_state_classe_courses.search` · `GET /v2/classes/search` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"swahili"` |
| `p` | no | integer |  |

Example:

```json
{
  "action": "education.us_ohio_state_classe_courses.search",
  "inputs": {
    "q": "swahili"
  }
}
```

## Site map

Crawled 1 page(s) on https://classes.osu.edu.

