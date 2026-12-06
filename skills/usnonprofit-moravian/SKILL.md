# Moravian Church in North America

The official website of Moravian Church in North America: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.moravian.org
- **API:** https://www.moravian.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Moravian Church in North America

`social.usnonprofit_moravian_news.search` · `GET /posts` · passed 3/3 live tests, ~197 ms

Latest news, announcements and notices published on the official website of Moravian Church in North America, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_moravian_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Moravian Church in North America

`social.usnonprofit_moravian_pages.search` · `GET /pages` · passed 3/3 live tests, ~196 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Moravian Church in North America.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_moravian_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Moravian Church in North America

`social.usnonprofit_moravian_search.search` · `GET /search` · passed 3/3 live tests, ~206 ms

Search all news and pages on the official website of Moravian Church in North America and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"invitations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_moravian_search.search",
  "inputs": {
    "search": "invitations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.moravian.org.

