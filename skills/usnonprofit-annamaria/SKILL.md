# Anna Maria College

The official website of Anna Maria College: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://annamaria.edu
- **API:** https://annamaria.edu/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Anna Maria College

`social.usnonprofit_annamari_news.search` · `GET /posts` · passed 3/3 live tests, ~1380 ms

Latest news, announcements and notices published on the official website of Anna Maria College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_annamari_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Anna Maria College

`social.usnonprofit_annamari_pages.search` · `GET /pages` · passed 3/3 live tests, ~2811 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Anna Maria College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_annamari_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Anna Maria College

`social.usnonprofit_annamari_search.search` · `GET /search` · passed 3/3 live tests, ~1883 ms

Search all news and pages on the official website of Anna Maria College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"chapter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_annamari_search.search",
  "inputs": {
    "search": "chapter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://annamaria.edu.

