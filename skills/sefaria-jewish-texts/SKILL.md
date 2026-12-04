# Sefaria Jewish Texts

Read the Hebrew Bible, Talmud and other Jewish texts in Hebrew and English, see how each book is organised, and get today's study calendar.

- **Category:** text
- **Website:** https://developers.sefaria.org/
- **API:** https://www.sefaria.org
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get today's readings in the Jewish study calendars

`text.sefaria_jewish_texts_calendar.list` · `GET /api/calendars` · passed 3/3 live tests, ~121 ms

Example:

```json
{
  "action": "text.sefaria_jewish_texts_calendar.list",
  "inputs": {}
}
```

### Get a passage in Hebrew with details of available translations

`text.sefaria_jewish_texts_texts.get` · `GET /api/v3/texts/{ref}` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ref` | yes | string | `"Genesis.1.1"` |

Example:

```json
{
  "action": "text.sefaria_jewish_texts_texts.get",
  "inputs": {
    "ref": "Genesis.1.1"
  }
}
```

### Get the outline and description of a book

`text.sefaria_jewish_texts_texts2.get` · `GET /api/index/{title}` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `title` | yes | string | `"Genesis"` |

Example:

```json
{
  "action": "text.sefaria_jewish_texts_texts2.get",
  "inputs": {
    "title": "Genesis"
  }
}
```

## Site map

Crawled 3 page(s) on https://developers.sefaria.org.
Publishes llms.txt.

