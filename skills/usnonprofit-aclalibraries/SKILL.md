# Allegheny County Library Association

The official website of Allegheny County Library Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://aclalibraries.org
- **API:** https://aclalibraries.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Allegheny County Library Association

`social.usnonprofit_aclalibr_news.search` · `GET /posts` · passed 3/3 live tests, ~1058 ms

Latest news, announcements and notices published on the official website of Allegheny County Library Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aclalibr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Allegheny County Library Association

`social.usnonprofit_aclalibr_pages.search` · `GET /pages` · passed 3/3 live tests, ~790 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Allegheny County Library Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aclalibr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Allegheny County Library Associa…

`social.usnonprofit_aclalibr_search.search` · `GET /search` · passed 3/3 live tests, ~1136 ms

Search all news and pages on the official website of Allegheny County Library Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"librarian"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aclalibr_search.search",
  "inputs": {
    "search": "librarian",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://aclalibraries.org.

