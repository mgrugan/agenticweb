# Sigma Alpha Epsilon

The official website of Sigma Alpha Epsilon: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://sae.net
- **API:** https://sae.net/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sigma Alpha Epsilon

`social.usnonprofit_sae_news.search` · `GET /posts` · passed 3/3 live tests, ~6041 ms

Latest news, announcements and notices published on the official website of Sigma Alpha Epsilon, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sae_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sigma Alpha Epsilon

`social.usnonprofit_sae_pages.search` · `GET /pages` · passed 3/3 live tests, ~2279 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sigma Alpha Epsilon.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sae_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sigma Alpha Epsilon

`social.usnonprofit_sae_search.search` · `GET /search` · passed 3/3 live tests, ~4064 ms

Search all news and pages on the official website of Sigma Alpha Epsilon and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"brotherhood"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sae_search.search",
  "inputs": {
    "search": "brotherhood",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://sae.net.

