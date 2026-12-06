# Boys & Girls Clubs of the Fox Valley

The official website of Boys & Girls Clubs of the Fox Valley: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.bgclubfoxvalley.org
- **API:** https://www.bgclubfoxvalley.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Boys & Girls Clubs of the Fox Valley

`social.usnonprofit_bgclubfo_news.search` · `GET /posts` · passed 3/3 live tests, ~1610 ms

Latest news, announcements and notices published on the official website of Boys & Girls Clubs of the Fox Valley, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bgclubfo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Boys & Girls Clubs of the Fox Valley

`social.usnonprofit_bgclubfo_pages.search` · `GET /pages` · passed 3/3 live tests, ~745 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boys & Girls Clubs of the Fox Valley.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bgclubfo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boys & Girls Clubs of the Fox Va…

`social.usnonprofit_bgclubfo_search.search` · `GET /search` · passed 3/3 live tests, ~834 ms

Search all news and pages on the official website of Boys & Girls Clubs of the Fox Valley and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reimagined"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bgclubfo_search.search",
  "inputs": {
    "search": "reimagined",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bgclubfoxvalley.org.

