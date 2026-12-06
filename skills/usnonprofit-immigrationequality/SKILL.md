# Immigration Equality

The official website of Immigration Equality: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://immigrationequality.org
- **API:** https://immigrationequality.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Immigration Equality

`social.usnonprofit_immigrat_news.search` · `GET /posts` · passed 3/3 live tests, ~1307 ms

Latest news, announcements and notices published on the official website of Immigration Equality, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_immigrat_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Immigration Equality

`social.usnonprofit_immigrat_pages.search` · `GET /pages` · passed 3/3 live tests, ~909 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Immigration Equality.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_immigrat_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Immigration Equality

`social.usnonprofit_immigrat_search.search` · `GET /search` · passed 3/3 live tests, ~1756 ms

Search all news and pages on the official website of Immigration Equality and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"general"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_immigrat_search.search",
  "inputs": {
    "search": "general",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://immigrationequality.org.

