# Schmidt Ocean Institute

The official website of Schmidt Ocean Institute: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://schmidtocean.org
- **API:** https://schmidtocean.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Schmidt Ocean Institute

`social.usnonprofit_schmidto_news.search` · `GET /posts` · passed 3/3 live tests, ~1254 ms

Latest news, announcements and notices published on the official website of Schmidt Ocean Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_schmidto_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Schmidt Ocean Institute

`social.usnonprofit_schmidto_pages.search` · `GET /pages` · passed 3/3 live tests, ~1157 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Schmidt Ocean Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_schmidto_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Schmidt Ocean Institute

`social.usnonprofit_schmidto_search.search` · `GET /search` · passed 3/3 live tests, ~1512 ms

Search all news and pages on the official website of Schmidt Ocean Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"prehistoric"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_schmidto_search.search",
  "inputs": {
    "search": "prehistoric",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://schmidtocean.org.

