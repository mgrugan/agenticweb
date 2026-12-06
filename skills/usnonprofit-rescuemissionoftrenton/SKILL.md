# Rescue Mission of Trenton

The official website of Rescue Mission of Trenton: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.rescuemissionoftrenton.org
- **API:** https://www.rescuemissionoftrenton.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Rescue Mission of Trenton

`social.usnonprofit_rescuemi_news.search` · `GET /posts` · passed 3/3 live tests, ~727 ms

Latest news, announcements and notices published on the official website of Rescue Mission of Trenton, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rescuemi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Rescue Mission of Trenton

`social.usnonprofit_rescuemi_pages.search` · `GET /pages` · passed 3/3 live tests, ~940 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Rescue Mission of Trenton.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rescuemi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Rescue Mission of Trenton

`social.usnonprofit_rescuemi_search.search` · `GET /search` · passed 3/3 live tests, ~1550 ms

Search all news and pages on the official website of Rescue Mission of Trenton and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_rescuemi_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.rescuemissionoftrenton.org.

