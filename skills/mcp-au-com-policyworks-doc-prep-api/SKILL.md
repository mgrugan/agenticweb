# LLM Document Prep API

Prepare documents for LLM pipelines.

Hosted MCP server `https://doc-prep-api.steve-cc1.workers.dev/mcp`, listed in the official MCP registry as `au.com.policyworks/doc-prep-api`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **RAG Chunker** (`developer.doc_prep_api_chunk_document_rag.get`): Split Markdown and prose for retrieval with heading paths, overlap and token estimates.
