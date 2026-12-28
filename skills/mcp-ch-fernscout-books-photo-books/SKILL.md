# Photo Book – Fernscout

Photo book, Fotobuch, livre photo or fotolibro: your AI agent designs it, we print and ship it.

Hosted MCP server `https://books.fernscout.ch/mcp`, listed in the official MCP registry as `ch.fernscout.books/photo-books`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Show example books** (`media.photo_books_show_examples.get`): Use this when the person asks for examples of printed photo books (Fotobuch, livre photo, fotolibro), wants inspiration for one, has just added Photo Book or asks what it can do. Shows twelve very different example books to leaf through, each with the one sentence it was made from.
- **Choose the book** (`media.photo_books_choose_size.get`): Use this only when the person asks which sizes a printed photo book (photobook, Fotobuch, livre photo, album photo, fotolibro) can have or what it costs. Shows the four sizes to scale with prices; Fernscout's pick is portrait, 21 x 28 cm (A4 outside Switzerland) with a stiff cover. Somebody who just wants a book needs no list of sizes. Not for editing photos, printing documents or posters, or finding books to read.
- **Design guide** (`media.photo_books_design_guide.get`): How to design a book that fits only this person. Topics: idea (find the thought of the book), elements (everything you can place, with working snippets), examples (very different books as pictures, with the code of single pages), pages (rhythm, words, print), people (guest pages for a wedding, birthday or reunion: a round portrait, name and relation for everyone who was there), review (what a strict printer looks at when all pages are there), extras (stories, places, weather and people that make the book better than its photos). And one short topic for each kind of book, to read before anythin
