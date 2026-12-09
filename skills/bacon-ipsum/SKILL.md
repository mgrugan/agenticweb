# Bacon Ipsum

Generate meaty placeholder text (a fun alternative to lorem ipsum) for design mock-ups and drafts.

- **Category:** text
- **Website:** https://baconipsum.com/json-api/
- **API:** https://baconipsum.com
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Generate placeholder paragraphs

`text.bacon_ipsum_lorem.get` · `GET /api/` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `type` | yes | string | `"meat-and-filler"` |
| `paras` | no | integer |  |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "text.bacon_ipsum_lorem.get",
  "inputs": {
    "type": "meat-and-filler",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://baconipsum.com.
Forms found: 3 (1 search).

