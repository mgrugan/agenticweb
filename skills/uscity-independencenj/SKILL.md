# Independence Township

The official website of Independence Township: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.independencenj.com
- **API:** https://www.independencenj.com/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Independence Township

`government.uscity_independencen_news.search` · `GET /posts` · passed 3/3 live tests, ~1227 ms

Latest news, announcements and notices published on the official website of Independence Township, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_independencen_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Independence Township

`government.uscity_independencen_pages.search` · `GET /pages` · passed 3/3 live tests, ~1357 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Independence Township.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_independencen_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.independencenj.com.

## Not used

- `/search`: failed live test: HTTP 404

