# Maine Press Association

The official website of Maine Press Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://mainepressassociation.org
- **API:** https://mainepressassociation.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Maine Press Association

`social.usnonprofit_mainepre_news.search` · `GET /posts` · passed 3/3 live tests, ~1025 ms

Latest news, announcements and notices published on the official website of Maine Press Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mainepre_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Maine Press Association

`social.usnonprofit_mainepre_pages.search` · `GET /pages` · passed 3/3 live tests, ~959 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Maine Press Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mainepre_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Maine Press Association

`social.usnonprofit_mainepre_search.search` · `GET /search` · passed 3/3 live tests, ~1064 ms

Search all news and pages on the official website of Maine Press Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"advertiser"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mainepre_search.search",
  "inputs": {
    "search": "advertiser",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mainepressassociation.org.

