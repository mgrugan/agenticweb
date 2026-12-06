# Florence Christian School

The official website of Florence Christian School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.fcseagles.org
- **API:** https://www.fcseagles.org/wp-json/wp/v2
- **robots.txt:** 47 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Florence Christian School

`education.usschool_fcseagles_news.search` · `GET /posts` · passed 3/3 live tests, ~1192 ms

Latest news, announcements and notices published on the official website of Florence Christian School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_fcseagles_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Florence Christian School

`education.usschool_fcseagles_pages.search` · `GET /pages` · passed 3/3 live tests, ~1102 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Florence Christian School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_fcseagles_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Florence Christian School

`education.usschool_fcseagles_search.search` · `GET /search` · passed 3/3 live tests, ~1454 ms

Search all news and pages on the official website of Florence Christian School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"creation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_fcseagles_search.search",
  "inputs": {
    "search": "creation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fcseagles.org.

