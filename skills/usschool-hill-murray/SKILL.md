# Hill-Murray School

The official website of Hill-Murray School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.hill-murray.org
- **API:** https://www.hill-murray.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Hill-Murray School

`education.usschool_hill_murray_news.search` · `GET /posts` · passed 3/3 live tests, ~1557 ms

Latest news, announcements and notices published on the official website of Hill-Murray School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_hill_murray_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Hill-Murray School

`education.usschool_hill_murray_pages.search` · `GET /pages` · passed 3/3 live tests, ~1811 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Hill-Murray School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_hill_murray_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Hill-Murray School

`education.usschool_hill_murray_search.search` · `GET /search` · passed 3/3 live tests, ~1082 ms

Search all news and pages on the official website of Hill-Murray School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"attends"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_hill_murray_search.search",
  "inputs": {
    "search": "attends",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.hill-murray.org.

