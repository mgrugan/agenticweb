# Unwrite tools

Unwrite's free tools: clean AI text, links, QR codes, share previews, PDFs, images and archives.

Hosted MCP server `https://unwrite.co/mcp`, listed in the official MCP registry as `co.unwrite/tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Clean AI text** (`tools.tools_unwrite_clean_ai_text.get`): Cleans up AI-written text. Replaces stock AI phrases, turns curly quotes and long dashes into plain ones, and removes hidden characters and extra spaces. Can change the spelling to British, American, Canadian, Australian or New Zealand English. Leaves code, URLs and quotations alone. Returns the cleaned text and the number of changes. We don’t store your text.
- **Explain what looks AI-written** (`tools.tools_unwrite_explain_ai_signals.get`): Lists what makes a text look AI-written: leftover chatbot text, stock phrases, patterns such as "it’s not this, it’s that", overused words, long dashes and hidden characters. For each one, says why it looks like AI, how to fix it and how often it appears, with examples from the text. Doesn’t give an AI score. Returns an empty list if nothing stands out.
