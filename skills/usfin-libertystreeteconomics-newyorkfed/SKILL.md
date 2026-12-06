# Liberty Street Economics (New York Fed)

The official website of Liberty Street Economics (New York Fed): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://libertystreeteconomics.newyorkfed.org
- **API:** https://libertystreeteconomics.newyorkfed.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Liberty Street Economics (New York Fed)

`finance.usfin_libertystreete_news.search` · `GET /posts` · passed 3/3 live tests, ~558 ms

Latest news, announcements and notices published on the official website of Liberty Street Economics (New York Fed), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_libertystreete_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Liberty Street Economics (New Yo…

`finance.usfin_libertystreete_search.search` · `GET /search` · passed 3/3 live tests, ~1382 ms

Search all news and pages on the official website of Liberty Street Economics (New York Fed) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"corporate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_libertystreete_search.search",
  "inputs": {
    "search": "corporate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://libertystreeteconomics.newyorkfed.org.

## Not used

- `/pages`: failed live test: empty list

