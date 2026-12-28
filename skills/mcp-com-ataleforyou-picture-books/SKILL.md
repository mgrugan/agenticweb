# A Tale for You: picture books

Plan or make a children's picture book in the chat and have it printed as an A4 hardback.

Hosted MCP server `https://www.ataleforyou.com/mcp/print`, listed in the official MCP registry as `com.ataleforyou/picture-books`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Price of a printed picture book** (`media.picture_books_get_print_price.get`): Use this when the user asks what a printed picture book costs, or needs the page to upload their own pictures. Answers the price of one hardback before shipping, how many spreads it can have, and that page.
- **Plan a personalised picture book** (`media.picture_books_plan_picture_book.get`): Use this when the user wants a story made for a child they know, with the child as the hero. Answers a link to the shop's book maker with the age, theme, lesson, style and idea already chosen. The child's name and photo are added there: leave them out here.
