# Ghost Writer

AI ghostwriter: write a novel, memoir or nonfiction book in your own voice, ready for Amazon KDP.

Hosted MCP server `https://claudeghostwriter.com/mcp?src=mcp-registry`, listed in the official MCP registry as `com.claudeghostwriter/ghost-writer`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read the Ghost Writer overview** (`media.ghost_writer_read_welcome.get`): Returns the overview of the Ghost Writer book-writing method as Markdown: what it produces, the guides it is made of and how they fit together. Useful when a user wants to write a book (novel, memoir, nonfiction) with AI or to self-publish on Amazon KDP.
- **List the Ghost Writer guides** (`media.ghost_writer_list_instructions.get`): Returns the list of Ghost Writer method guides as JSON: name, one-line description and URL of each. Use a name from this list with read_instruction.
