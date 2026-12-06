# Association for Asian Studies

The official website of Association for Asian Studies: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.asianstudies.org
- **API:** https://www.asianstudies.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 600s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Association for Asian Studies

`social.usnonprofit_asianstu_news.search` · `GET /posts` · passed 3/3 live tests, ~3166 ms

Latest news, announcements and notices published on the official website of Association for Asian Studies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_asianstu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Association for Asian Studies

`social.usnonprofit_asianstu_pages.search` · `GET /pages` · passed 3/3 live tests, ~3075 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Association for Asian Studies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_asianstu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Association for Asian Studies

`social.usnonprofit_asianstu_search.search` · `GET /search` · passed 3/3 live tests, ~3802 ms

Search all news and pages on the official website of Association for Asian Studies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mountaineering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_asianstu_search.search",
  "inputs": {
    "search": "mountaineering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.asianstudies.org.

