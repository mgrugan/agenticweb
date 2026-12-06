# Seven Hills School

The official website of Seven Hills School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.7hills.org
- **API:** https://www.7hills.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Seven Hills School

`education.usschool_7hills_news.search` · `GET /posts` · passed 3/3 live tests, ~1883 ms

Latest news, announcements and notices published on the official website of Seven Hills School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_7hills_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Seven Hills School

`education.usschool_7hills_pages.search` · `GET /pages` · passed 3/3 live tests, ~2966 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Seven Hills School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_7hills_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Seven Hills School

`education.usschool_7hills_search.search` · `GET /search` · passed 3/3 live tests, ~2999 ms

Search all news and pages on the official website of Seven Hills School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"annual"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_7hills_search.search",
  "inputs": {
    "search": "annual",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.7hills.org.

