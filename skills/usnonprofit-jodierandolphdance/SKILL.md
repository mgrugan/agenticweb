# Jodie Randolph Dance

The official website of Jodie Randolph Dance: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://jodierandolphdance.com
- **API:** https://jodierandolphdance.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jodie Randolph Dance

`social.usnonprofit_jodieran_news.search` · `GET /posts` · passed 3/3 live tests, ~1594 ms

Latest news, announcements and notices published on the official website of Jodie Randolph Dance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jodieran_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jodie Randolph Dance

`social.usnonprofit_jodieran_pages.search` · `GET /pages` · passed 3/3 live tests, ~1513 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jodie Randolph Dance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jodieran_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jodie Randolph Dance

`social.usnonprofit_jodieran_search.search` · `GET /search` · passed 3/3 live tests, ~1487 ms

Search all news and pages on the official website of Jodie Randolph Dance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"debut"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jodieran_search.search",
  "inputs": {
    "search": "debut",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://jodierandolphdance.com.

