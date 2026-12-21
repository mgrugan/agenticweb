# EvalMatch — LLM Security Scanner & Prompt Firewall Swarm

Zero-auth LLM security audit & <1ms prompt-injection firewall for sites, MCP schemas & agent inputs.

Hosted MCP server `https://evalmatch.com/mcp`, listed in the official MCP registry as `com.evalmatch/llm-security-prompt-firewall`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Parse PDF or Image to Markdown ($0.00 Free CPU + Verified Auto-Route)** (`tools.llm_security_prompt_evalmatch_parse.get`): Route a PDF or PNG/JPEG/WebP through EvalMatch: auto-route (evalmatch/auto, evalmatch/auto:free, evalmatch/auto:floor, evalmatch/auto:nitro), fallback chain (models=[...]), or any hosted engine (reducto/extract, mistral/ocr-latest, llamaparse/fast, llamaparse/agentic, datalab/marker-cloud, unstructured/api, openrouter/vlm-relay, strictparse/v1.2, tesseract/ocr-cpu, mupdf/mutool, poppler/pdftotext, etc.). Pass custom 'assertions' to define your own verification contract. Free CPU calls = $0.00 forever.
- **Extract Verified Typed JSON from PDF (Haskell Data.Ratio Math Proof)** (`tools.llm_security_prompt_evalmatch_extract.get`): Extract typed JSON from any PDF/image with deterministic Haskell Data.Ratio arithmetic & schema verification (invoices, Brazilian DANFE/NF-e with SEFAZ math + mod-11 Chave de Acesso & CNPJ proofs, EOBs, CMS-1500, bank statements, rent rolls, balance sheets, freight BOLs, or custom JSON Schema).
