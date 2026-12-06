# Central Texas Museum-Automtv

The official website of Central Texas Museum-Automtv: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://ctmah.org
- **API:** https://ctmah.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Central Texas Museum-Automtv

`places.usmuseum_ctmah_news.search` · `GET /posts` · passed 3/3 live tests, ~688 ms

Latest news, announcements and notices published on the official website of Central Texas Museum-Automtv, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_ctmah_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Central Texas Museum-Automtv

`places.usmuseum_ctmah_search.search` · `GET /search` · passed 3/3 live tests, ~2461 ms

Search all news and pages on the official website of Central Texas Museum-Automtv and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"begravning"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_ctmah_search.search",
  "inputs": {
    "search": "begravning",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ctmah.org.

## Not used

- `/pages`: failed live test: empty list

