# K9 Partners for Patriots

The official website of K9 Partners for Patriots: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://k9partnersforpatriots.com
- **API:** https://k9partnersforpatriots.com/wp-json/wp/v2
- **robots.txt:** 14 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from K9 Partners for Patriots

`social.usnonprofit_k9partne_news.search` · `GET /posts` · passed 3/3 live tests, ~1166 ms

Latest news, announcements and notices published on the official website of K9 Partners for Patriots, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_k9partne_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of K9 Partners for Patriots

`social.usnonprofit_k9partne_pages.search` · `GET /pages` · passed 3/3 live tests, ~1490 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of K9 Partners for Patriots.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_k9partne_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of K9 Partners for Patriots

`social.usnonprofit_k9partne_search.search` · `GET /search` · passed 3/3 live tests, ~857 ms

Search all news and pages on the official website of K9 Partners for Patriots and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"partnership"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_k9partne_search.search",
  "inputs": {
    "search": "partnership",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://k9partnersforpatriots.com.

