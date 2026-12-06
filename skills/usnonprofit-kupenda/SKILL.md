# Kupenda for the Children

The official website of Kupenda for the Children: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://kupenda.org
- **API:** https://kupenda.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Kupenda for the Children

`social.usnonprofit_kupenda_news.search` · `GET /posts` · passed 3/3 live tests, ~2817 ms

Latest news, announcements and notices published on the official website of Kupenda for the Children, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_kupenda_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Kupenda for the Children

`social.usnonprofit_kupenda_pages.search` · `GET /pages` · passed 3/3 live tests, ~1875 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Kupenda for the Children.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_kupenda_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Kupenda for the Children

`social.usnonprofit_kupenda_search.search` · `GET /search` · passed 3/3 live tests, ~3269 ms

Search all news and pages on the official website of Kupenda for the Children and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"discovering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_kupenda_search.search",
  "inputs": {
    "search": "discovering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://kupenda.org.

