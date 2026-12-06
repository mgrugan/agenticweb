# American Society for Laser Medicine and Surgery

The official website of American Society for Laser Medicine and Surgery: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aslms.org
- **API:** https://www.aslms.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Society for Laser Medicine and Su…

`social.usnonprofit_aslms_news.search` · `GET /posts` · passed 3/3 live tests, ~1772 ms

Latest news, announcements and notices published on the official website of American Society for Laser Medicine and Surgery, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aslms_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Society for Laser Medicine and…

`social.usnonprofit_aslms_pages.search` · `GET /pages` · passed 3/3 live tests, ~1374 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Society for Laser Medicine and Surgery.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aslms_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Society for Laser Medic…

`social.usnonprofit_aslms_search.search` · `GET /search` · passed 3/3 live tests, ~1211 ms

Search all news and pages on the official website of American Society for Laser Medicine and Surgery and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"satisfaction"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aslms_search.search",
  "inputs": {
    "search": "satisfaction",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aslms.org.

