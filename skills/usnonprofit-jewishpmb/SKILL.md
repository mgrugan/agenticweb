# United Jewish Federation of Princeton Mercer Bucks

The official website of United Jewish Federation of Princeton Mercer Bucks: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://jewishpmb.org
- **API:** https://jewishpmb.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from United Jewish Federation of Princeton Merc…

`social.usnonprofit_jewishpm_news.search` · `GET /posts` · passed 3/3 live tests, ~1933 ms

Latest news, announcements and notices published on the official website of United Jewish Federation of Princeton Mercer Bucks, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jewishpm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of United Jewish Federation of Prin…

`social.usnonprofit_jewishpm_search.search` · `GET /search` · passed 3/3 live tests, ~734 ms

Search all news and pages on the official website of United Jewish Federation of Princeton Mercer Bucks and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mercer"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jewishpm_search.search",
  "inputs": {
    "search": "mercer",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://jewishpmb.org.

## Not used

- `/pages`: failed live test: HTTP 403

