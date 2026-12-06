# National Association of Women Judges

The official website of National Association of Women Judges: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.nawj.org
- **API:** https://www.nawj.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Association of Women Judges

`social.usnonprofit_nawj_news.search` · `GET /posts` · passed 3/3 live tests, ~1692 ms

Latest news, announcements and notices published on the official website of National Association of Women Judges, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nawj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Association of Women Judges

`social.usnonprofit_nawj_pages.search` · `GET /pages` · passed 3/3 live tests, ~853 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Association of Women Judges.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nawj_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Association of Women Ju…

`social.usnonprofit_nawj_search.search` · `GET /search` · passed 3/3 live tests, ~1126 ms

Search all news and pages on the official website of National Association of Women Judges and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bransdorfer"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nawj_search.search",
  "inputs": {
    "search": "bransdorfer",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nawj.org.

