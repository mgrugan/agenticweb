# LlmFiles

Convert PDF, DOCX, XLSX and 25 other formats to clean Markdown for LLMs and RAG. No key or account.

Hosted MCP server `https://llmfiles.com/mcp`, listed in the official MCP registry as `com.llmfiles/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List accepted file formats** (`tools.mcp_list_formats.get`): Every extension LlmFiles accepts and what it becomes in Markdown. Call it when unsure whether a format is supported before asking a user for a file.
