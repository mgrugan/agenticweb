# Randall University

The official website of Randall University: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.ru.edu
- **API:** https://www.ru.edu/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Randall University

`education.usschool_ru_news.search` · `GET /posts` · passed 3/3 live tests, ~1117 ms

Latest news, announcements and notices published on the official website of Randall University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_ru_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Randall University

`education.usschool_ru_pages.search` · `GET /pages` · passed 3/3 live tests, ~2080 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Randall University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_ru_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Randall University

`education.usschool_ru_search.search` · `GET /search` · passed 3/3 live tests, ~1089 ms

Search all news and pages on the official website of Randall University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appointments"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_ru_search.search",
  "inputs": {
    "search": "appointments",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ru.edu.

