# EvalMatch — Defensive Agent Swarm & Prompt-Injection Firewall

Zero-auth prompt-injection & MCP tool-poisoning firewall (<1 ms Haskell swarm): ALLOW/BLOCK + clean.

Hosted MCP server `https://evalmatch.com/mcp`, listed in the official MCP registry as `com.evalmatch/prompt-injection-firewall`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Parse PDF or Image to Markdown ($0.00 Free CPU + Verified Auto-Route)** (`tools.prompt_injection_fir_evalmatch_parse.get`): Route a PDF or PNG/JPEG/WebP through EvalMatch: auto-route (evalmatch/auto, evalmatch/auto:free, evalmatch/auto:floor, evalmatch/auto:nitro), fallback chain (models=[...]), or any hosted engine (reducto/extract, mistral/ocr-latest, llamaparse/fast, llamaparse/agentic, datalab/marker-cloud, unstructured/api, openrouter/vlm-relay, strictparse/v1.2, tesseract/ocr-cpu, mupdf/mutool, poppler/pdftotext, etc.). Pass custom 'assertions' to define your own verification contract. Free CPU calls = $0.00 forever.
- **Extract Verified Typed JSON from PDF (Haskell Data.Ratio Math Proof)** (`tools.prompt_injection_fir_evalmatch_extract.get`): Extract typed JSON from any PDF/image with deterministic Haskell Data.Ratio arithmetic & schema verification (invoices, Brazilian DANFE/NF-e with SEFAZ math + mod-11 Chave de Acesso & CNPJ proofs, EOBs, CMS-1500, bank statements, rent rolls, balance sheets, freight BOLs, or custom JSON Schema).
- **Split Multi-Document PDF Packet into Page Ranges** (`tools.prompt_injection_fir_evalmatch_split.get`): Split a multi-document PDF packet into contiguous page ranges & document types (tries $0.00 free CPU page-boundary splitting first, auto-escalating to StrictParse/VLM on scanned packets).
- **Translate PDF or Scan to French, Uzbek & 40+ Languages** (`tools.prompt_injection_fir_evalmatch_translate.get`): Parse any PDF or scan and translate live into French (fr), Uzbek (uz Latin / uz-cyrl Cyrillic), or any target language(s) with structure preservation and deterministic Haskell char_stats. First 2 PDFs free (no key), then $3.50/1k pages PAYG or custom volume pricing at https://evalmatch.com/book.
