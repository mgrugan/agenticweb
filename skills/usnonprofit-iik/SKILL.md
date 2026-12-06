# Invest in Kids

The official website of Invest in Kids: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://iik.org
- **API:** https://iik.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Invest in Kids

`social.usnonprofit_iik_news.search` · `GET /posts` · passed 3/3 live tests, ~2019 ms

Latest news, announcements and notices published on the official website of Invest in Kids, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iik_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Invest in Kids

`social.usnonprofit_iik_pages.search` · `GET /pages` · passed 3/3 live tests, ~1855 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Invest in Kids.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iik_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Invest in Kids

`social.usnonprofit_iik_search.search` · `GET /search` · passed 3/3 live tests, ~1576 ms

Search all news and pages on the official website of Invest in Kids and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"updates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iik_search.search",
  "inputs": {
    "search": "updates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://iik.org.

