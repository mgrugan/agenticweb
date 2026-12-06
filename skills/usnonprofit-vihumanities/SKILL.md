# Virgin Islands Humanities Council

The official website of Virgin Islands Humanities Council: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://vihumanities.org
- **API:** https://vihumanities.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Virgin Islands Humanities Council

`social.usnonprofit_vihumani_news.search` · `GET /posts` · passed 3/3 live tests, ~1727 ms

Latest news, announcements and notices published on the official website of Virgin Islands Humanities Council, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vihumani_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Virgin Islands Humanities Council

`social.usnonprofit_vihumani_search.search` · `GET /search` · passed 3/3 live tests, ~1121 ms

Search all news and pages on the official website of Virgin Islands Humanities Council and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"memberikan"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_vihumani_search.search",
  "inputs": {
    "search": "memberikan",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://vihumanities.org.

## Not used

- `/pages`: failed live test: empty list

