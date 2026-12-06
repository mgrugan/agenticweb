# Quest Science Center

The official website of Quest Science Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://quest-science.org
- **API:** https://quest-science.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Quest Science Center

`social.usnonprofit_quest_sc_news.search` · `GET /posts` · passed 3/3 live tests, ~1909 ms

Latest news, announcements and notices published on the official website of Quest Science Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_quest_sc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Quest Science Center

`social.usnonprofit_quest_sc_pages.search` · `GET /pages` · passed 3/3 live tests, ~2671 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Quest Science Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_quest_sc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Quest Science Center

`social.usnonprofit_quest_sc_search.search` · `GET /search` · passed 3/3 live tests, ~1669 ms

Search all news and pages on the official website of Quest Science Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fairgrounds"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_quest_sc_search.search",
  "inputs": {
    "search": "fairgrounds",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://quest-science.org.

