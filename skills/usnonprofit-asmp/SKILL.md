# American Society of Media Photographers

The official website of American Society of Media Photographers: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.asmp.org
- **API:** https://www.asmp.org/wp-json/wp/v2
- **robots.txt:** 29 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Society of Media Photographers

`social.usnonprofit_asmp_news.search` · `GET /posts` · passed 3/3 live tests, ~1282 ms

Latest news, announcements and notices published on the official website of American Society of Media Photographers, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_asmp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Society of Media Photographers

`social.usnonprofit_asmp_pages.search` · `GET /pages` · passed 3/3 live tests, ~1772 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Society of Media Photographers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_asmp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Society of Media Photog…

`social.usnonprofit_asmp_search.search` · `GET /search` · passed 3/3 live tests, ~1738 ms

Search all news and pages on the official website of American Society of Media Photographers and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"weekend"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_asmp_search.search",
  "inputs": {
    "search": "weekend",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.asmp.org.

