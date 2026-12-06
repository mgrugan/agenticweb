# Samedoc: Translate PDF & PDF to Word

Translate PDFs and scans into another language in the same layout, every number kept. PDF to Word.

Hosted MCP server `https://samedoc.app/mcp`, listed in the official MCP registry as `app.samedoc/samedoc`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a link to upload a document** (`tools.samedoc_get_upload_link.get`): Use this when the user's document can't be handed to translate_document or convert_to_word here (no attachment support, no https link): returns a page where they upload it and get the translated document or Word file.
