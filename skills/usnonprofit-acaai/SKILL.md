# American College of Allergy, Asthma and Immunology

The official website of American College of Allergy, Asthma and Immunology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://acaai.org
- **API:** https://acaai.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American College of Allergy, Asthma and Im…

`social.usnonprofit_acaai_news.search` · `GET /posts` · passed 3/3 live tests, ~1111 ms

Latest news, announcements and notices published on the official website of American College of Allergy, Asthma and Immunology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acaai_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American College of Allergy, Asthma and…

`social.usnonprofit_acaai_pages.search` · `GET /pages` · passed 3/3 live tests, ~1840 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American College of Allergy, Asthma and Immunology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acaai_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American College of Allergy, Ast…

`social.usnonprofit_acaai_search.search` · `GET /search` · passed 3/3 live tests, ~1870 ms

Search all news and pages on the official website of American College of Allergy, Asthma and Immunology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_acaai_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://acaai.org.

