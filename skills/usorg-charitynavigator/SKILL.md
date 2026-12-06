# Charity Navigator

The official website of Charity Navigator: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.charitynavigator.org
- **API:** https://www.charitynavigator.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Charity Navigator

`business.usorg_charitynavigat_news.search` · `GET /posts` · passed 3/3 live tests, ~779 ms

Latest news, announcements and notices published on the official website of Charity Navigator, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_charitynavigat_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Charity Navigator

`business.usorg_charitynavigat_pages.search` · `GET /pages` · passed 3/3 live tests, ~1060 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Charity Navigator.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_charitynavigat_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Charity Navigator

`business.usorg_charitynavigat_search.search` · `GET /search` · passed 3/3 live tests, ~483 ms

Search all news and pages on the official website of Charity Navigator and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"charity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_charitynavigat_search.search",
  "inputs": {
    "search": "charity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.charitynavigator.org.

