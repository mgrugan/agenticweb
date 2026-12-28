# DocTwill

Search DocTwill's docs, get tested code, and compare measured results of document readers.

Hosted MCP server `https://www.doctwill.com/mcp`, listed in the official MCP registry as `com.doctwill/docs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the DocTwill documentation** (`search.docs_search_docs.search`): Search the documentation, guides, comparisons and FAQ of DocTwill, the open source library that turns PDF, Office, CAD and Power BI files into Markdown and into passages with citations. Use it for questions on how to do something, on options, formats, limits, licence or privacy. Returns the best matching sections with their addresses.
- **Measured results of six document readers** (`search.docs_get_benchmark.get`): Measured results of DocTwill, Apache Tika, Xberg, MarkItDown, Docling and PyMuPDF4LLM on the same public files, for one file format or for the five Office and PDF formats together: recall, precision and F1 of the text, merged cells, accuracy of answers (all files searched, or the right file known), time and failed files. Use it to compare document parsers. The notes say where a lead is proven, where it may be chance, and where others are better.
- **Tested code for DocTwill** (`search.docs_get_code.get`): Python code for one task with DocTwill, for a given file format. Each piece ran with the released package before it was put here. Use it when somebody wants to convert a file, cut it into passages for search, read tables, Excel formulas, macros or a scan, or read a whole folder. Returns the code, a note, and what it prints for a sample file where there is one.
