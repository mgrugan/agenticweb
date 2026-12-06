# Choice Hotels International Foundation

The official website of Choice Hotels International Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://choicesprogramme.org
- **API:** https://choicesprogramme.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Choice Hotels International Foundation

`business.usorg_choicesprogram_news.search` · `GET /posts` · passed 3/3 live tests, ~1726 ms

Latest news, announcements and notices published on the official website of Choice Hotels International Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_choicesprogram_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Choice Hotels International Foundation

`business.usorg_choicesprogram_pages.search` · `GET /pages` · passed 3/3 live tests, ~458 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Choice Hotels International Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_choicesprogram_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Choice Hotels International Foun…

`business.usorg_choicesprogram_search.search` · `GET /search` · passed 3/3 live tests, ~675 ms

Search all news and pages on the official website of Choice Hotels International Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"calculator"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_choicesprogram_search.search",
  "inputs": {
    "search": "calculator",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://choicesprogramme.org.

