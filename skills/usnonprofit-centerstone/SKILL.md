# Centerstone

The official website of Centerstone: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://centerstone.org
- **API:** https://centerstone.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Centerstone

`social.usnonprofit_centerst_news.search` · `GET /posts` · passed 3/3 live tests, ~757 ms

Latest news, announcements and notices published on the official website of Centerstone, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_centerst_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Centerstone

`social.usnonprofit_centerst_pages.search` · `GET /pages` · passed 3/3 live tests, ~842 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Centerstone.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_centerst_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Centerstone

`social.usnonprofit_centerst_search.search` · `GET /search` · passed 3/3 live tests, ~1083 ms

Search all news and pages on the official website of Centerstone and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mirror"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_centerst_search.search",
  "inputs": {
    "search": "mirror",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://centerstone.org.

