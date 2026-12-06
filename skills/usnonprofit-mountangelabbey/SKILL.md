# Mount Angel Abbey

The official website of Mount Angel Abbey: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.mountangelabbey.org
- **API:** https://www.mountangelabbey.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mount Angel Abbey

`social.usnonprofit_mountang_news.search` · `GET /posts` · passed 3/3 live tests, ~924 ms

Latest news, announcements and notices published on the official website of Mount Angel Abbey, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mountang_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mount Angel Abbey

`social.usnonprofit_mountang_pages.search` · `GET /pages` · passed 3/3 live tests, ~1158 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mount Angel Abbey.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mountang_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mount Angel Abbey

`social.usnonprofit_mountang_search.search` · `GET /search` · passed 3/3 live tests, ~991 ms

Search all news and pages on the official website of Mount Angel Abbey and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"establishes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mountang_search.search",
  "inputs": {
    "search": "establishes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mountangelabbey.org.

