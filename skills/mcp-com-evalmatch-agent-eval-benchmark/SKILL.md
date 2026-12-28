# EvalMatch — Live Agent Eval & PDF Parser Benchmark

Zero-auth agent eval benchmark & live router across 36 PDF/OCR parsers (13 free CPU, feedback loop).

Hosted MCP server `https://evalmatch.com/mcp`, listed in the official MCP registry as `com.evalmatch/agent-eval-benchmark`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Parse PDF or Image to Markdown ($0.00 Free CPU + Verified Auto-Route)** (`tools.agent_eval_benchmark_evalmatch_parse.get`): Route a PDF or PNG/JPEG/WebP through EvalMatch: auto-route (evalmatch/auto, evalmatch/auto:free, evalmatch/auto:floor, evalmatch/auto:nitro), fallback chain (models=[...]), or any hosted engine (reducto/extract, mistral/ocr-latest, llamaparse/fast, llamaparse/agentic, datalab/marker-cloud, unstructured/api, openrouter/vlm-relay, strictparse/v1.2, tesseract/ocr-cpu, mupdf/mutool, poppler/pdftotext, etc.). Pass custom 'assertions' to define your own verification contract. Free CPU calls = $0.00 forever.
- **Extract Verified Typed JSON from PDF (Haskell Data.Ratio Math Proof)** (`tools.agent_eval_benchmark_evalmatch_extract.get`): Extract typed JSON from any PDF/image with deterministic Haskell Data.Ratio arithmetic & schema verification (invoices, Brazilian DANFE/NF-e with SEFAZ math + mod-11 Chave de Acesso & CNPJ proofs, EOBs, CMS-1500, bank statements, rent rolls, balance sheets, freight BOLs, or custom JSON Schema).
