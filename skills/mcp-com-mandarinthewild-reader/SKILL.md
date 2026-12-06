# Mandarin The Wild Reader

Read real Chinese word by word: each word's meaning in its sentence, its pinyin and its parts.

Hosted MCP server `https://mandarinthewild.com/mcp`, listed in the official MCP registry as `com.mandarinthewild/reader`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read real Mandarin** (`tools.reader_read_mandarin.get`): Use this when the learner wants to read Mandarin text: an article excerpt, message or subtitle they paste, or a short passage, story or dialogue you write for them when they ask to practice reading. Opens an interactive reader where they hover or tap words for meaning in context, pinyin, parts and uncertainty, and can save a word to review later. Keeps the text exactly; reading is anonymous and saves nothing. Use inspect_mandarin_word for one specific word. Does not fetch links or transcribe media.
- **Understand a word in its sentence** (`tools.reader_inspect_mandarin_word.get`): Use this when the learner asks what one Mandarin word or pattern means, how it is said or what it is made of: pass its sentence and the word's offset, or the word alone at offset 0. Returns MTW’s contextual word card with expected pinyin, meaning status, parts and offered alternatives. Count Unicode code points, not UTF-16 units; preserve the original passage. A null card means no applicable Mandarin target. Does not save or grade learning.
