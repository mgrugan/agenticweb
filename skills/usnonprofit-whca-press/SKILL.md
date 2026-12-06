# White House Correspondents' Association

The official website of White House Correspondents' Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://whca.press
- **API:** https://whca.press/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from White House Correspondents' Association

`social.usnonprofit_whca_pre_news.search` · `GET /posts` · passed 3/3 live tests, ~820 ms

Latest news, announcements and notices published on the official website of White House Correspondents' Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_whca_pre_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of White House Correspondents' Association

`social.usnonprofit_whca_pre_pages.search` · `GET /pages` · passed 3/3 live tests, ~1041 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of White House Correspondents' Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_whca_pre_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of White House Correspondents' Asso…

`social.usnonprofit_whca_pre_search.search` · `GET /search` · passed 3/3 live tests, ~775 ms

Search all news and pages on the official website of White House Correspondents' Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"restriction"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_whca_pre_search.search",
  "inputs": {
    "search": "restriction",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://whca.press.

