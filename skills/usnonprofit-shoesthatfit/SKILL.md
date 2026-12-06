# Shoes That Fit

The official website of Shoes That Fit: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.shoesthatfit.org
- **API:** https://www.shoesthatfit.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Shoes That Fit

`social.usnonprofit_shoestha_news.search` · `GET /posts` · passed 3/3 live tests, ~740 ms

Latest news, announcements and notices published on the official website of Shoes That Fit, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shoestha_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Shoes That Fit

`social.usnonprofit_shoestha_pages.search` · `GET /pages` · passed 3/3 live tests, ~895 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Shoes That Fit.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shoestha_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Shoes That Fit

`social.usnonprofit_shoestha_search.search` · `GET /search` · passed 3/3 live tests, ~1321 ms

Search all news and pages on the official website of Shoes That Fit and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"honoring"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_shoestha_search.search",
  "inputs": {
    "search": "honoring",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.shoesthatfit.org.

