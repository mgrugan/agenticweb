# Faceabot PDF text extractor

Read the text of any public PDF, page by page, plus page count and metadata. Free, no key.

Hosted MCP server `https://pdf.faceabot.com/mcp`, listed in the official MCP registry as `com.faceabot/pdf`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Extract text from a PDF** (`tools.pdf_pdf_extract_text.get`): Reads a PDF from its public https address and returns its text, page by page (parse / read a PDF: invoices, papers, reports, contracts, forms…). Up to 10 MB; use start to read further. Use when: you need the text content of a PDF file. Not for scanned PDFs (images only): those need OCR. Example: {"url":"https://pdf.faceabot.com/sample.pdf"}
- **PDF information** (`tools.pdf_pdf_info.get`): Number of pages, title, author, creation date and whether the PDF has extractable text. Use when: you want to know what a PDF is before reading it. Example: {"url":"https://pdf.faceabot.com/sample.pdf"}
