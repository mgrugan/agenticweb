# Akron Carnegie Public Library

The official website of Akron Carnegie Public Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://akron.lib.in.us
- **API:** https://akron.lib.in.us/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Akron Carnegie Public Library

`social.usnonprofit_akron_li_news.search` · `GET /posts` · passed 3/3 live tests, ~1009 ms

Latest news, announcements and notices published on the official website of Akron Carnegie Public Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_akron_li_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Akron Carnegie Public Library

`social.usnonprofit_akron_li_pages.search` · `GET /pages` · passed 3/3 live tests, ~1357 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Akron Carnegie Public Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_akron_li_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Akron Carnegie Public Library

`social.usnonprofit_akron_li_search.search` · `GET /search` · passed 3/3 live tests, ~1570 ms

Search all news and pages on the official website of Akron Carnegie Public Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_akron_li_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://akron.lib.in.us.

