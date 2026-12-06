# Fairbanks Community Food Bank Service

The official website of Fairbanks Community Food Bank Service: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://fairbanksfoodbank.org
- **API:** https://fairbanksfoodbank.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fairbanks Community Food Bank Service

`social.usnonprofit_fairbank_news.search` · `GET /posts` · passed 3/3 live tests, ~2352 ms

Latest news, announcements and notices published on the official website of Fairbanks Community Food Bank Service, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fairbank_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fairbanks Community Food Bank Service

`social.usnonprofit_fairbank_pages.search` · `GET /pages` · passed 3/3 live tests, ~2486 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fairbanks Community Food Bank Service.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fairbank_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fairbanks Community Food Bank Se…

`social.usnonprofit_fairbank_search.search` · `GET /search` · passed 3/3 live tests, ~2007 ms

Search all news and pages on the official website of Fairbanks Community Food Bank Service and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"facejacket"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_fairbank_search.search",
  "inputs": {
    "search": "facejacket",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fairbanksfoodbank.org.

