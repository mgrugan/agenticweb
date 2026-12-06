# Institute for Education in International Media

The official website of Institute for Education in International Media: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://ieimedia.com
- **API:** https://ieimedia.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Institute for Education in International M…

`business.usorg_ieimedia_news.search` · `GET /posts` · passed 3/3 live tests, ~1164 ms

Latest news, announcements and notices published on the official website of Institute for Education in International Media, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ieimedia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Institute for Education in Internationa…

`business.usorg_ieimedia_pages.search` · `GET /pages` · passed 3/3 live tests, ~332 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Institute for Education in International Media.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ieimedia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Institute for Education in Inter…

`business.usorg_ieimedia_search.search` · `GET /search` · passed 3/3 live tests, ~671 ms

Search all news and pages on the official website of Institute for Education in International Media and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sohbati"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_ieimedia_search.search",
  "inputs": {
    "search": "sohbati",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ieimedia.com.

