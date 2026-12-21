# Unwrite tools

Unwrite's free tools: clean AI text, links, QR codes, share previews, PDFs, images and archives.

Hosted MCP server `https://unwrite.co/mcp`, listed in the official MCP registry as `co.unwrite/tools`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Clean AI text** (`tools.tools_unwrite_clean_ai_text.get`): Clean text written with AI the way unwrite.co/gpt does: hidden characters, long dashes, curly quotes and stray spaces become plain ones, stock AI phrases are replaced, and the spelling stays British, American or as written. Returns the cleaned text and how many changes were made. Nothing is stored.
- **Explain what looks AI-written** (`tools.tools_unwrite_explain_ai_signals.get`): List what makes a text look AI-written, as unwrite.co/gpt shows it: stock phrases by kind, long dashes and hidden characters, each with why it reads as AI, how to fix it, how often it occurs and examples from the text. It gives reasons, never a score. Plain, varied writing gives none.
