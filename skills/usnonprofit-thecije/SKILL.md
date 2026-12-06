# Center for Initiatives in Jewish Education

The official website of Center for Initiatives in Jewish Education: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://thecije.org
- **API:** https://thecije.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center for Initiatives in Jewish Education

`social.usnonprofit_thecije_news.search` · `GET /posts` · passed 3/3 live tests, ~1095 ms

Latest news, announcements and notices published on the official website of Center for Initiatives in Jewish Education, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thecije_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Center for Initiatives in Jewish Education

`social.usnonprofit_thecije_pages.search` · `GET /pages` · passed 3/3 live tests, ~209 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Center for Initiatives in Jewish Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thecije_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center for Initiatives in Jewish…

`social.usnonprofit_thecije_search.search` · `GET /search` · passed 3/3 live tests, ~1855 ms

Search all news and pages on the official website of Center for Initiatives in Jewish Education and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"engineering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_thecije_search.search",
  "inputs": {
    "search": "engineering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://thecije.org.

