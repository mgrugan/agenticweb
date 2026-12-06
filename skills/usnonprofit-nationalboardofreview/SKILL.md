# National Board of Review of Motion Pictures

The official website of National Board of Review of Motion Pictures: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nationalboardofreview.org
- **API:** https://nationalboardofreview.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Board of Review of Motion Pictures

`social.usnonprofit_national_news.search` · `GET /posts` · passed 3/3 live tests, ~1019 ms

Latest news, announcements and notices published on the official website of National Board of Review of Motion Pictures, newest first. Add search words to narrow them down.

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

### Find pages on the official website of National Board of Review of Motion Pict…

`social.usnonprofit_national_pages.search` · `GET /pages` · passed 3/3 live tests, ~1076 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Board of Review of Motion Pictures.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_national_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Board of Review of Moti…

`social.usnonprofit_national_search.search` · `GET /search` · passed 3/3 live tests, ~857 ms

Search all news and pages on the official website of National Board of Review of Motion Pictures and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"national"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_national_search.search",
  "inputs": {
    "search": "national",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nationalboardofreview.org.

