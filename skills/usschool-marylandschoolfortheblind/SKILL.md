# Maryland School for the Blind

The official website of Maryland School for the Blind: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.marylandschoolfortheblind.org
- **API:** https://www.marylandschoolfortheblind.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Maryland School for the Blind

`education.usschool_marylandsch_news.search` · `GET /posts` · passed 3/3 live tests, ~2899 ms

Latest news, announcements and notices published on the official website of Maryland School for the Blind, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_marylandsch_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Maryland School for the Blind

`education.usschool_marylandsch_pages.search` · `GET /pages` · passed 3/3 live tests, ~3121 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Maryland School for the Blind.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_marylandsch_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Maryland School for the Blind

`education.usschool_marylandsch_search.search` · `GET /search` · passed 3/3 live tests, ~3198 ms

Search all news and pages on the official website of Maryland School for the Blind and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"workshop"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_marylandsch_search.search",
  "inputs": {
    "search": "workshop",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.marylandschoolfortheblind.org.

