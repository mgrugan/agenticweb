# LanguageTool Proofreading

Check any text for spelling, grammar and style mistakes in more than 30 languages before it is published.

- **Category:** text
- **Website:** https://languagetool.org/http-api/swagger-ui/
- **API:** https://api.languagetool.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Languages that can be checked

`text.languagetool_proofreading.list` · `GET /v2/languages` · passed 3/3 live tests, ~315 ms

Example:

```json
{
  "action": "text.languagetool_proofreading.list",
  "inputs": {}
}
```

### Find spelling and grammar mistakes in a text

`text.languagetool_proofreading.search` · `GET /v2/check` · passed 3/3 live tests, ~222 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `text` | yes | string | `"Their going to love this offer"` |
| `language` | yes | string | `"en-US"` |

Example:

```json
{
  "action": "text.languagetool_proofreading.search",
  "inputs": {
    "text": "Their going to love this offer",
    "language": "en-US"
  }
}
```

## Site map

Crawled 1 page(s) on https://languagetool.org.
Forms found: 1 (0 search).

