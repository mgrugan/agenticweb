# National Jewish Center for Learning and Leadership

The official website of National Jewish Center for Learning and Leadership: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.clal.org
- **API:** https://www.clal.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Jewish Center for Learning and Le…

`social.usnonprofit_clal_news.search` · `GET /posts` · passed 3/3 live tests, ~983 ms

Latest news, announcements and notices published on the official website of National Jewish Center for Learning and Leadership, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_clal_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Jewish Center for Learning and…

`social.usnonprofit_clal_pages.search` · `GET /pages` · passed 3/3 live tests, ~1119 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Jewish Center for Learning and Leadership.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_clal_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Jewish Center for Learn…

`social.usnonprofit_clal_search.search` · `GET /search` · passed 3/3 live tests, ~690 ms

Search all news and pages on the official website of National Jewish Center for Learning and Leadership and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"remember"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_clal_search.search",
  "inputs": {
    "search": "remember",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.clal.org.

