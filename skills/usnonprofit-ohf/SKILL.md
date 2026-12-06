# Oxalosis and Hyperoxaluria Foundation

The official website of Oxalosis and Hyperoxaluria Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ohf.org
- **API:** https://ohf.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Oxalosis and Hyperoxaluria Foundation

`social.usnonprofit_ohf_news.search` · `GET /posts` · passed 3/3 live tests, ~1229 ms

Latest news, announcements and notices published on the official website of Oxalosis and Hyperoxaluria Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ohf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Oxalosis and Hyperoxaluria Foundation

`social.usnonprofit_ohf_pages.search` · `GET /pages` · passed 3/3 live tests, ~1004 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Oxalosis and Hyperoxaluria Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ohf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Oxalosis and Hyperoxaluria Found…

`social.usnonprofit_ohf_search.search` · `GET /search` · passed 3/3 live tests, ~497 ms

Search all news and pages on the official website of Oxalosis and Hyperoxaluria Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"oxalates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ohf_search.search",
  "inputs": {
    "search": "oxalates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ohf.org.
Publishes llms.txt.

