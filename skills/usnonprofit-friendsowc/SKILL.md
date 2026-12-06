# Friends of Old Woman Creek

The official website of Friends of Old Woman Creek: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://friendsowc.org
- **API:** https://friendsowc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Friends of Old Woman Creek

`social.usnonprofit_friendso_news.search` · `GET /posts` · passed 3/3 live tests, ~1094 ms

Latest news, announcements and notices published on the official website of Friends of Old Woman Creek, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_friendso_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Friends of Old Woman Creek

`social.usnonprofit_friendso_search.search` · `GET /search` · passed 3/3 live tests, ~1787 ms

Search all news and pages on the official website of Friends of Old Woman Creek and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"friends"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_friendso_search.search",
  "inputs": {
    "search": "friends",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://friendsowc.org.

## Not used

- `/pages`: failed live test: not JSON

