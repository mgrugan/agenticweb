# OpenStax Free Textbooks

List the free, peer-reviewed OpenStax textbooks for school and college courses, with their subjects and whether each book is live.

- **Category:** education
- **Website:** https://openstax.org/subjects
- **API:** https://openstax.org
- **robots.txt:** 14 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List OpenStax textbooks with subjects and covers

`education.openstax_textbooks_textbooks.list` · `GET /apps/cms/api/v2/pages/` · passed 3/3 live tests, ~340 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `type` | yes | string | `"books.Book"` |
| `fields` | yes | string | `"title,book_state,book_subjects,cover_url"` |
| `limit` | yes | integer | `5` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "education.openstax_textbooks_textbooks.list",
  "inputs": {
    "type": "books.Book",
    "fields": "title,book_state,book_subjects,cover_url",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://openstax.org.

