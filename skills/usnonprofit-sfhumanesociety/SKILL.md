# Santa Fe Animal Shelter & Humane Society

The official website of Santa Fe Animal Shelter & Humane Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sfhumanesociety.org
- **API:** https://www.sfhumanesociety.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Santa Fe Animal Shelter & Humane Society

`social.usnonprofit_sfhumane_news.search` · `GET /posts` · passed 3/3 live tests, ~2408 ms

Latest news, announcements and notices published on the official website of Santa Fe Animal Shelter & Humane Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sfhumane_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Santa Fe Animal Shelter & Humane Society

`social.usnonprofit_sfhumane_pages.search` · `GET /pages` · passed 3/3 live tests, ~1860 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Santa Fe Animal Shelter & Humane Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sfhumane_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Santa Fe Animal Shelter & Humane…

`social.usnonprofit_sfhumane_search.search` · `GET /search` · passed 3/3 live tests, ~2137 ms

Search all news and pages on the official website of Santa Fe Animal Shelter & Humane Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"transfers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sfhumane_search.search",
  "inputs": {
    "search": "transfers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sfhumanesociety.org.

