# Siouxland Community Foundation

The official website of Siouxland Community Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://siouxlandcommunityfoundation.org
- **API:** https://siouxlandcommunityfoundation.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Siouxland Community Foundation

`social.usnonprofit_siouxlan_news.search` · `GET /posts` · passed 3/3 live tests, ~1226 ms

Latest news, announcements and notices published on the official website of Siouxland Community Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_siouxlan_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Siouxland Community Foundation

`social.usnonprofit_siouxlan_pages.search` · `GET /pages` · passed 3/3 live tests, ~1105 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Siouxland Community Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_siouxlan_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Siouxland Community Foundation

`social.usnonprofit_siouxlan_search.search` · `GET /search` · passed 3/3 live tests, ~1322 ms

Search all news and pages on the official website of Siouxland Community Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sentence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_siouxlan_search.search",
  "inputs": {
    "search": "sentence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://siouxlandcommunityfoundation.org.

