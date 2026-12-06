# Boys & Girls Clubs of Snohomish County

The official website of Boys & Girls Clubs of Snohomish County: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://bgcsc.org
- **API:** https://bgcsc.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Boys & Girls Clubs of Snohomish County

`social.usnonprofit_bgcsc_news.search` · `GET /posts` · passed 3/3 live tests, ~1964 ms

Latest news, announcements and notices published on the official website of Boys & Girls Clubs of Snohomish County, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bgcsc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Boys & Girls Clubs of Snohomish County

`social.usnonprofit_bgcsc_pages.search` · `GET /pages` · passed 3/3 live tests, ~808 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boys & Girls Clubs of Snohomish County.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bgcsc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boys & Girls Clubs of Snohomish …

`social.usnonprofit_bgcsc_search.search` · `GET /search` · passed 3/3 live tests, ~735 ms

Search all news and pages on the official website of Boys & Girls Clubs of Snohomish County and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spirit"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bgcsc_search.search",
  "inputs": {
    "search": "spirit",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bgcsc.org.

