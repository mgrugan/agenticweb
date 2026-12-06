# Fons Vitae

The official website of Fons Vitae: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://fonsvitae.com
- **API:** https://fonsvitae.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fons Vitae

`social.usnonprofit_fonsvita_news.search` · `GET /posts` · passed 3/3 live tests, ~1396 ms

Latest news, announcements and notices published on the official website of Fons Vitae, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fonsvita_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fons Vitae

`social.usnonprofit_fonsvita_pages.search` · `GET /pages` · passed 3/3 live tests, ~971 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fons Vitae.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fonsvita_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fons Vitae

`social.usnonprofit_fonsvita_search.search` · `GET /search` · passed 3/3 live tests, ~3080 ms

Search all news and pages on the official website of Fons Vitae and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"arrangement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_fonsvita_search.search",
  "inputs": {
    "search": "arrangement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fonsvitae.com.

