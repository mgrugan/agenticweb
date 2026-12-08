# Fireside Folio

Free public-domain books, comics, puzzles and art for your e-reader, plus Daily reads and tasks.

Hosted MCP server `https://firesidefolio.com/mcp`, listed in the official MCP registry as `com.firesidefolio/fireside-folio`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the free library** (`tools.fireside_folio_search_library.search`): Search Fireside Folio's free catalogue: classic and open-licence books, children's picture books, comics, magazines, puzzle books (sudoku, mazes, crosswords-style puzzles, calcudoku…), printable templates, planners and handwriting or maths practice sheets. Returns an id for each item.
- **Search the encyclopedias** (`tools.fireside_folio_search_encyclopedia.search`): Search the encyclopedias for articles to read on an e-reader: Wikipedia, the Simple English Wikipedia (short, plain articles), Wikivoyage (travel guides), and old reference works in the public domain — the 1911 Encyclopædia Britannica, the Catholic Encyclopedia (1913), the Dictionary of National Biography (1885–1900) and The New International Encyclopædia (1905). Returns each article's source and title.
- **Today on Wikipedia** (`tools.fireside_folio_todays_wikipedia.get`): Wikipedia's featured article of the day and its 'On this day' events.
- **Find blogs and news sites** (`tools.fireside_folio_find_news_sources.search`): Search the blogs, newsletters and news sites a reader can add to their Daily reads edition. Returns an id for each source.
- **Search the museum** (`tools.fireside_folio_search_museum.search`): Search hundreds of thousands of public-domain artworks from The Met, the Art Institute of Chicago, the National Gallery of Art, the Rijksmuseum, the Cleveland Museum of Art, SMK (Denmark), the Smithsonian and the Wellcome Collection: paintings, prints, drawings, photographs, maps, manuscripts, sculpture and more. Use a room for a curated theme. Returns a ref for each work.
