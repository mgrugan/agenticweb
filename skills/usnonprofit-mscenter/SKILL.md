# Rocky Mountain MS Center

The official website of Rocky Mountain MS Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://mscenter.org
- **API:** https://mscenter.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 20s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Rocky Mountain MS Center

`social.usnonprofit_mscenter_news.search` · `GET /posts` · passed 3/3 live tests, ~1391 ms

Latest news, announcements and notices published on the official website of Rocky Mountain MS Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mscenter_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Rocky Mountain MS Center

`social.usnonprofit_mscenter_pages.search` · `GET /pages` · passed 3/3 live tests, ~3498 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Rocky Mountain MS Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mscenter_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Rocky Mountain MS Center

`social.usnonprofit_mscenter_search.search` · `GET /search` · passed 3/3 live tests, ~4547 ms

Search all news and pages on the official website of Rocky Mountain MS Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"conversations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mscenter_search.search",
  "inputs": {
    "search": "conversations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mscenter.org.

