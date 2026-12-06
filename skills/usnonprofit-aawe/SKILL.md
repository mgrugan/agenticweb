# American Association for Wind Engineering

The official website of American Association for Wind Engineering: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aawe.org
- **API:** https://www.aawe.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Association for Wind Engineering

`social.usnonprofit_aawe_news.search` · `GET /posts` · passed 3/3 live tests, ~2441 ms

Latest news, announcements and notices published on the official website of American Association for Wind Engineering, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aawe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Association for Wind Engineering

`social.usnonprofit_aawe_pages.search` · `GET /pages` · passed 3/3 live tests, ~1107 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Association for Wind Engineering.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aawe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Association for Wind En…

`social.usnonprofit_aawe_search.search` · `GET /search` · passed 3/3 live tests, ~1173 ms

Search all news and pages on the official website of American Association for Wind Engineering and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"engineering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aawe_search.search",
  "inputs": {
    "search": "engineering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aawe.org.

