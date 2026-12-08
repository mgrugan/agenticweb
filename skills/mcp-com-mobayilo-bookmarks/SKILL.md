# Bookmarks (bookmarks.mobayilo.com)

Search, read and save links on a personal bookmarks board. Reads are public; saving uses OAuth.

Hosted MCP server `https://bookmarks.mobayilo.com/mcp`, listed in the official MCP registry as `com.mobayilo/bookmarks`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List bookmarks** (`search.bookmarks_list_bookmarks.get`): List saved bookmarks (links with a title, description, category and tags), newest first. Filter by category slug and page with limit/offset; `total` says how many match. Use search_bookmarks to find bookmarks by words, and list_categories for the category slugs.
- **Search bookmarks** (`search.bookmarks_search_bookmarks.search`): Find saved bookmarks whose title or description contains the text `q`, newest first. Matching is a case-insensitive substring match in any language (`D1`, `café`, `東京`); it is not fuzzy and does not rank. Narrow by category slug; page with limit/offset.
- **List categories** (`search.bookmarks_list_categories.get`): List every category (id, name, slug) with the number of bookmarks in each, sorted by name. Use the slugs to filter list_bookmarks and search_bookmarks, and as `categorySlug` when you save or update a bookmark.
- **Export as an OKF bundle** (`search.bookmarks_export_okf.get`): Export every bookmark as an Open Knowledge Format (OKF v0.1) bundle: one markdown file with YAML frontmatter per bookmark, a folder per category, index.md files and log.md. The REST route returns a zip file; other interfaces return the files as JSON.
