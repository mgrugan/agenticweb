# Dokyumi Document Extraction

Save schemas, preflight processing charges, extract approved documents and export owned results.

Hosted MCP server `https://dokyumi.com/mcp`, listed in the official MCP registry as `com.dokyumi/document-extraction`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Preview document fields and totals** (`tools.document_extraction_preview_document_table.get`): Read labeled fields and compare invoice math in one redacted text excerpt. Returns typed fields, review flags, CSV, JSON and a local PDF reader link. Use a short description for the link. Keep the file on the device. Exclude personal details and identifiers. Sharing includes exception descriptions only.
- **Plan an extraction workflow** (`tools.document_extraction_prepare_extraction_workflow.get`): Match a document type or redacted list of fields to a reusable schema, review rules and server-side API examples. Creates no schema, uploads or webhooks.
