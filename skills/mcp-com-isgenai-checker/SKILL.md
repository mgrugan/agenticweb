# isGenAI

AI detector for images, text and links: reads C2PA, AI labels and saved prompts, adds an AI score.

Hosted MCP server `https://isgenai.com/mcp`, listed in the official MCP registry as `com.isgenai/checker`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Is this text AI-written? AI text detector** (`tools.checker_check_text.get`): AI text detector: check pasted text or code (up to 16,000 characters, 30 languages) for AI. Returns an AI-likelihood score with the reasons behind it (300+ characters, about 100 for Chinese, Japanese or Korean), flags chatbot leftovers such as ChatGPT citation tags and unfilled placeholders, and quotes any statement of AI use or named AI tool (ChatGPT, Claude, Gemini, Copilot) word for word. Use for: is this essay, email, post, review or code written by AI or ChatGPT? A score is an estimate, not proof of authorship. Private: no public report is created. Docs: https://isgenai.com/developers/mcp
