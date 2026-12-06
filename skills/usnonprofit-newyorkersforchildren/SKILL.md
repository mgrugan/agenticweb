# New Yorkers For Children

The official website of New Yorkers For Children: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.newyorkersforchildren.org
- **API:** https://www.newyorkersforchildren.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New Yorkers For Children

`social.usnonprofit_newyorke_news.search` · `GET /posts` · passed 3/3 live tests, ~1648 ms

Latest news, announcements and notices published on the official website of New Yorkers For Children, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_newyorke_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New Yorkers For Children

`social.usnonprofit_newyorke_pages.search` · `GET /pages` · passed 3/3 live tests, ~2886 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New Yorkers For Children.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_newyorke_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New Yorkers For Children

`social.usnonprofit_newyorke_search.search` · `GET /search` · passed 3/3 live tests, ~2032 ms

Search all news and pages on the official website of New Yorkers For Children and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"partnership"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_newyorke_search.search",
  "inputs": {
    "search": "partnership",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.newyorkersforchildren.org.

