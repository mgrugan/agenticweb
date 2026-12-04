# Kanji

Look up Japanese kanji: meanings, readings, stroke count, school grade and JLPT level, and get the lists of kanji taught in each grade.

- **Category:** education
- **Website:** https://kanjiapi.dev/
- **API:** https://kanjiapi.dev
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the kanji taught in the first school grade

`education.kanjiapi_japanese_ka_japanese.get` · `GET /v1/kanji/grade-1` · passed 3/3 live tests, ~114 ms

Example:

```json
{
  "action": "education.kanjiapi_japanese_ka_japanese.get",
  "inputs": {}
}
```

### List the kanji for the beginner JLPT N5 exam

`education.kanjiapi_japanese_ka_japanese2.get` · `GET /v1/kanji/jlpt-5` · passed 3/3 live tests, ~113 ms

Example:

```json
{
  "action": "education.kanjiapi_japanese_ka_japanese2.get",
  "inputs": {}
}
```

### Get the meanings, readings, grade and JLPT level of a kanji

`education.kanjiapi_japanese_ka_japanese3.get` · `GET /v1/kanji/{character}` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `character` | yes | string | `"学"` |

Example:

```json
{
  "action": "education.kanjiapi_japanese_ka_japanese3.get",
  "inputs": {
    "character": "学"
  }
}
```

### Find the kanji that have a given reading

`education.kanjiapi_japanese_ka_japanese4.get` · `GET /v1/reading/{reading}` · passed 3/3 live tests, ~192 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `reading` | yes | string | `"がく"` |

Example:

```json
{
  "action": "education.kanjiapi_japanese_ka_japanese4.get",
  "inputs": {
    "reading": "がく"
  }
}
```

## Site map

Crawled 1 page(s) on https://kanjiapi.dev.

