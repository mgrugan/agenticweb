# Oral and Maxillofacial Surgery Foundation

The official website of Oral and Maxillofacial Surgery Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://omsfoundation.org
- **API:** https://omsfoundation.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Oral and Maxillofacial Surgery Foundation

`social.usnonprofit_omsfound_news.search` · `GET /posts` · passed 3/3 live tests, ~1253 ms

Latest news, announcements and notices published on the official website of Oral and Maxillofacial Surgery Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_omsfound_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Oral and Maxillofacial Surgery Foundation

`social.usnonprofit_omsfound_pages.search` · `GET /pages` · passed 3/3 live tests, ~718 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Oral and Maxillofacial Surgery Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_omsfound_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Oral and Maxillofacial Surgery F…

`social.usnonprofit_omsfound_search.search` · `GET /search` · passed 3/3 live tests, ~1663 ms

Search all news and pages on the official website of Oral and Maxillofacial Surgery Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"maxillofacial"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_omsfound_search.search",
  "inputs": {
    "search": "maxillofacial",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://omsfoundation.org.

