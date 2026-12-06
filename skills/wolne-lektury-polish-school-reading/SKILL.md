# Wolne Lektury (Polish School Reading)

A free library of the books on the Polish school reading list: find works by author, see a book's details and download links, and browse collections and literary periods.

- **Category:** education
- **Website:** https://wolnelektury.pl/api/
- **API:** https://wolnelektury.pl
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List themed collections, such as reading lists by school year

`education.wolne_lektury_polish_books.list` · `GET /api/collections/` · passed 3/3 live tests, ~142 ms

Example:

```json
{
  "action": "education.wolne_lektury_polish_books.list",
  "inputs": {}
}
```

### List literary periods

`education.wolne_lektury_polish_books2.list` · `GET /api/epochs/` · passed 3/3 live tests, ~146 ms

Example:

```json
{
  "action": "education.wolne_lektury_polish_books2.list",
  "inputs": {}
}
```

### List the books of an author

`education.wolne_lektury_polish_books.get` · `GET /api/authors/{author}/books/` · passed 3/3 live tests, ~489 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `author` | yes | string | `"adam-mickiewicz"` |

Example:

```json
{
  "action": "education.wolne_lektury_polish_books.get",
  "inputs": {
    "author": "adam-mickiewicz"
  }
}
```

### Get one book: period, genre, authors and links to text, PDF, EPUB and audio

`education.wolne_lektury_polish_books2.get` · `GET /api/books/{book}/` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `book` | yes | string | `"pan-tadeusz"` |

Example:

```json
{
  "action": "education.wolne_lektury_polish_books2.get",
  "inputs": {
    "book": "pan-tadeusz"
  }
}
```

## Site map

Crawled 3 page(s) on https://wolnelektury.pl.
Forms found: 20 (3 search).
OpenSearch: https://wolnelektury.pl/static/opensearch.dda9c02fec5d.xml

