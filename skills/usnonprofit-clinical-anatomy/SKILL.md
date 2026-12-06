# American Association of Clinical Anatomists

The official website of American Association of Clinical Anatomists: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://clinical-anatomy.org
- **API:** https://clinical-anatomy.org/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Association of Clinical Anatomists

`social.usnonprofit_clinical_news.search` · `GET /posts` · passed 3/3 live tests, ~2162 ms

Latest news, announcements and notices published on the official website of American Association of Clinical Anatomists, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_clinical_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Association of Clinical Anatom…

`social.usnonprofit_clinical_pages.search` · `GET /pages` · passed 3/3 live tests, ~1118 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Association of Clinical Anatomists.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_clinical_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Association of Clinical…

`social.usnonprofit_clinical_search.search` · `GET /search` · passed 3/3 live tests, ~825 ms

Search all news and pages on the official website of American Association of Clinical Anatomists and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"revolutionize"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_clinical_search.search",
  "inputs": {
    "search": "revolutionize",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://clinical-anatomy.org.

