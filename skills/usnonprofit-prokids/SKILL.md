# ProKids

The official website of ProKids: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.prokids.org
- **API:** https://www.prokids.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from ProKids

`social.usnonprofit_prokids_news.search` · `GET /posts` · passed 3/3 live tests, ~1796 ms

Latest news, announcements and notices published on the official website of ProKids, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prokids_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of ProKids

`social.usnonprofit_prokids_pages.search` · `GET /pages` · passed 3/3 live tests, ~2531 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of ProKids.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prokids_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of ProKids

`social.usnonprofit_prokids_search.search` · `GET /search` · passed 3/3 live tests, ~1936 ms

Search all news and pages on the official website of ProKids and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"stability"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_prokids_search.search",
  "inputs": {
    "search": "stability",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.prokids.org.

