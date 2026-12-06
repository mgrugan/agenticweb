# jwatte.com website tools

Website tool catalog, browser run links, article search, series and downloads from jwatte.com.

Hosted MCP server `https://jwatte.com/mcp`, listed in the official MCP registry as `com.jwatte/site`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List website tools** (`shopping.site_list_audit_tools.get`): Returns a page from the jwatte.com website-tool catalog in directory order, filtered by category or matching keywords. Each entry has a slug, title, category, description, source link and takes_url flag indicating whether it supports a browser run link. Includes the total count and next offset; 1 to 20 entries per page.
- **Search the blog** (`shopping.site_search_blog.search`): Searches the jwatte.com article catalog by keyword and returns up to 25 matches ranked by relevance, each with a title, publication date, source link and summary.
- **Newest articles** (`shopping.site_list_recent_articles.get`): Lists jwatte.com articles by publication date, newest first, from the same catalog as the blog and its RSS feed. Optional since date (YYYY-MM-DD) and paging with offset and next_offset; 1 to 25 per page. Each article has a title, publication date, source link and summary.
- **Search jwatte.com** (`shopping.site_search.search`): Searches jwatte.com articles, downloadable kits and website tools together and returns up to 10 results. Each result has an id, a title and its canonical https link, plus its kind (article, download or tool), the publication date for articles, and a short summary. A question about the newest articles is answered by publication date, newest first.
- **List downloadable kits** (`shopping.site_list_downloads.get`): Lists the downloadable kits, checklists, worksheets and scripts published on jwatte.com, newest linking article first, optionally filtered by keywords. Each entry has the file name, title, link, file type, size in bytes and the articles that link it. Includes the total count and next offset; 1 to 25 entries per page.
- **Get a contact form link** (`shopping.site_get_request_link.get`): Creates a link to the jwatte.com contact form with the subject and message filled in, for a tool request, a correction, a question or something else, optionally naming the jwatte.com page or tool it is about. The link only opens the form: the person adds their own name and email, reviews the text and presses Send. This tool sends nothing and stores nothing.
