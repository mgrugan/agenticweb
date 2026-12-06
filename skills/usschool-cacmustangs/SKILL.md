# Central Arkansas Christian Schools

The official website of Central Arkansas Christian Schools: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://cacmustangs.org
- **API:** https://cacmustangs.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Central Arkansas Christian Schools

`education.usschool_cacmustangs_news.search` · `GET /posts` · passed 3/3 live tests, ~1226 ms

Latest news, announcements and notices published on the official website of Central Arkansas Christian Schools, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_cacmustangs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Central Arkansas Christian Schools

`education.usschool_cacmustangs_pages.search` · `GET /pages` · passed 3/3 live tests, ~1886 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Central Arkansas Christian Schools.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_cacmustangs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Central Arkansas Christian Schools

`education.usschool_cacmustangs_search.search` · `GET /search` · passed 3/3 live tests, ~1106 ms

Search all news and pages on the official website of Central Arkansas Christian Schools and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mustang"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_cacmustangs_search.search",
  "inputs": {
    "search": "mustang",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cacmustangs.org.

