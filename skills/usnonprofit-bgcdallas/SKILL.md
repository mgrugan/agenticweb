# Boys & Girls Clubs of Greater Dallas

The official website of Boys & Girls Clubs of Greater Dallas: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.bgcdallas.org
- **API:** https://www.bgcdallas.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Boys & Girls Clubs of Greater Dallas

`social.usnonprofit_bgcdalla_news.search` · `GET /posts` · passed 3/3 live tests, ~1380 ms

Latest news, announcements and notices published on the official website of Boys & Girls Clubs of Greater Dallas, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bgcdalla_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Boys & Girls Clubs of Greater Dallas

`social.usnonprofit_bgcdalla_pages.search` · `GET /pages` · passed 3/3 live tests, ~1153 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boys & Girls Clubs of Greater Dallas.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bgcdalla_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boys & Girls Clubs of Greater Da…

`social.usnonprofit_bgcdalla_search.search` · `GET /search` · passed 3/3 live tests, ~858 ms

Search all news and pages on the official website of Boys & Girls Clubs of Greater Dallas and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tutoring"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bgcdalla_search.search",
  "inputs": {
    "search": "tutoring",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bgcdallas.org.

