# Minnesota Association of Community Theatres

The official website of Minnesota Association of Community Theatres: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.mn-act.net
- **API:** https://www.mn-act.net/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Minnesota Association of Community Theatres

`social.usnonprofit_mn_act_news.search` · `GET /posts` · passed 3/3 live tests, ~1855 ms

Latest news, announcements and notices published on the official website of Minnesota Association of Community Theatres, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mn_act_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Minnesota Association of Community Thea…

`social.usnonprofit_mn_act_pages.search` · `GET /pages` · passed 3/3 live tests, ~1129 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Minnesota Association of Community Theatres.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mn_act_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Minnesota Association of Communi…

`social.usnonprofit_mn_act_search.search` · `GET /search` · passed 3/3 live tests, ~1086 ms

Search all news and pages on the official website of Minnesota Association of Community Theatres and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"nutcracker"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mn_act_search.search",
  "inputs": {
    "search": "nutcracker",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mn-act.net.
Publishes llms.txt.

