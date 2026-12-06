# Financial Services Volunteer Corps

The official website of Financial Services Volunteer Corps: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.fsvc.org
- **API:** https://www.fsvc.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Financial Services Volunteer Corps

`social.usnonprofit_fsvc_news.search` · `GET /posts` · passed 3/3 live tests, ~121 ms

Latest news, announcements and notices published on the official website of Financial Services Volunteer Corps, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fsvc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Financial Services Volunteer Corps

`social.usnonprofit_fsvc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1275 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Financial Services Volunteer Corps.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fsvc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Financial Services Volunteer Corps

`social.usnonprofit_fsvc_search.search` · `GET /search` · passed 3/3 live tests, ~457 ms

Search all news and pages on the official website of Financial Services Volunteer Corps and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"october"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_fsvc_search.search",
  "inputs": {
    "search": "october",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fsvc.org.

