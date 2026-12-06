# Wolf Hollow Wildlife Rehabilitation Center

The official website of Wolf Hollow Wildlife Rehabilitation Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://wolfhollowwildlife.org
- **API:** https://wolfhollowwildlife.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Wolf Hollow Wildlife Rehabilitation Center

`social.usnonprofit_wolfholl_news.search` · `GET /posts` · passed 3/3 live tests, ~1879 ms

Latest news, announcements and notices published on the official website of Wolf Hollow Wildlife Rehabilitation Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wolfholl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Wolf Hollow Wildlife Rehabilitation Center

`social.usnonprofit_wolfholl_pages.search` · `GET /pages` · passed 3/3 live tests, ~2019 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Wolf Hollow Wildlife Rehabilitation Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wolfholl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Wolf Hollow Wildlife Rehabilitat…

`social.usnonprofit_wolfholl_search.search` · `GET /search` · passed 3/3 live tests, ~2103 ms

Search all news and pages on the official website of Wolf Hollow Wildlife Rehabilitation Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wildlife"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wolfholl_search.search",
  "inputs": {
    "search": "wildlife",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wolfhollowwildlife.org.

