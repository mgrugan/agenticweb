# Children's Museum of Richmond

The official website of Children's Museum of Richmond: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.childrensmuseumofrichmond.org
- **API:** https://www.childrensmuseumofrichmond.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Children's Museum of Richmond

`social.usnonprofit_children_news.search` · `GET /posts` · passed 3/3 live tests, ~910 ms

Latest news, announcements and notices published on the official website of Children's Museum of Richmond, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_children_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Children's Museum of Richmond

`social.usnonprofit_children_pages.search` · `GET /pages` · passed 3/3 live tests, ~2381 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Children's Museum of Richmond.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_children_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Children's Museum of Richmond

`social.usnonprofit_children_search.search` · `GET /search` · passed 3/3 live tests, ~1899 ms

Search all news and pages on the official website of Children's Museum of Richmond and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"movement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_children_search.search",
  "inputs": {
    "search": "movement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.childrensmuseumofrichmond.org.

