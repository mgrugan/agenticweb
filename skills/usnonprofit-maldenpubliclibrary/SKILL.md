# Malden Public Library

The official website of Malden Public Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://maldenpubliclibrary.org
- **API:** https://maldenpubliclibrary.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Malden Public Library

`social.usnonprofit_maldenpu_news.search` · `GET /posts` · passed 3/3 live tests, ~2217 ms

Latest news, announcements and notices published on the official website of Malden Public Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_maldenpu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Malden Public Library

`social.usnonprofit_maldenpu_pages.search` · `GET /pages` · passed 3/3 live tests, ~2002 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Malden Public Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_maldenpu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Malden Public Library

`social.usnonprofit_maldenpu_search.search` · `GET /search` · passed 3/3 live tests, ~2303 ms

Search all news and pages on the official website of Malden Public Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"decorations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_maldenpu_search.search",
  "inputs": {
    "search": "decorations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://maldenpubliclibrary.org.

