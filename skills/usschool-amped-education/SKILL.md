# AMPed Hybrid Academy

The official website of AMPed Hybrid Academy: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://amped.education
- **API:** https://amped.education/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from AMPed Hybrid Academy

`education.usschool_amped_educa_news.search` · `GET /posts` · passed 3/3 live tests, ~913 ms

Latest news, announcements and notices published on the official website of AMPed Hybrid Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_amped_educa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of AMPed Hybrid Academy

`education.usschool_amped_educa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1066 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of AMPed Hybrid Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_amped_educa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of AMPed Hybrid Academy

`education.usschool_amped_educa_search.search` · `GET /search` · passed 3/3 live tests, ~1029 ms

Search all news and pages on the official website of AMPed Hybrid Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"questions"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_amped_educa_search.search",
  "inputs": {
    "search": "questions",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://amped.education.
Publishes llms.txt.

