# National Families in Action

The official website of National Families in Action: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.nationalfamilies.org
- **API:** https://www.nationalfamilies.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Families in Action

`social.usnonprofit_national_news.search` · `GET /posts` · passed 3/3 live tests, ~796 ms

Latest news, announcements and notices published on the official website of National Families in Action, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_national_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Families in Action

`social.usnonprofit_national_search.search` · `GET /search` · passed 3/3 live tests, ~1395 ms

Search all news and pages on the official website of National Families in Action and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"transforming"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_national_search.search",
  "inputs": {
    "search": "transforming",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nationalfamilies.org.

## Not used

- `/pages`: failed live test: empty list

