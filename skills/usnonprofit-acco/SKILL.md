# American Childhood Cancer Organization

The official website of American Childhood Cancer Organization: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.acco.org
- **API:** https://www.acco.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Childhood Cancer Organization

`social.usnonprofit_acco_news.search` · `GET /posts` · passed 3/3 live tests, ~3385 ms

Latest news, announcements and notices published on the official website of American Childhood Cancer Organization, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Childhood Cancer Organization

`social.usnonprofit_acco_pages.search` · `GET /pages` · passed 3/3 live tests, ~2394 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Childhood Cancer Organization.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Childhood Cancer Organi…

`social.usnonprofit_acco_search.search` · `GET /search` · passed 3/3 live tests, ~1919 ms

Search all news and pages on the official website of American Childhood Cancer Organization and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ribbon"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_acco_search.search",
  "inputs": {
    "search": "ribbon",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.acco.org.

