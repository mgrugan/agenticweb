# RFC Editor

Official details of any internet standard (RFC): title, authors, publication date, status and which RFCs it updates or replaces.

- **Category:** developer
- **Website:** https://www.rfc-editor.org/
- **API:** https://www.rfc-editor.org
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get an RFC's title, authors, date and status

`developer.rfc_editor_standards.get` · `GET /rfc/{rfc}.json` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `rfc` | yes | string | `"rfc9110"` |

Example:

```json
{
  "action": "developer.rfc_editor_standards.get",
  "inputs": {
    "rfc": "rfc9110"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.rfc-editor.org.
Forms found: 2 (2 search).

