# Brainiall Pronunciation

Pronunciation assessment, phoneme scoring, speaker voice ID, audio transcription, speech synthesis.

Hosted MCP server `https://api.brainiall.com/mcp/pronunciation/mcp`, listed in the official MCP registry as `com.brainiall/pronunciation`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Phoneme Inventory** (`tools.pronunciation_get_phoneme_inventory.get`): Get the full phoneme inventory supported by the pronunciation scorer. Returns a list of all English phonemes the engine can assess, including ARPAbet symbol, IPA equivalent, example word, and phoneme category (vowel, consonant, diphthong). Returns: list of dicts, each with keys: - arpabet (str): ARPAbet symbol (e.g. 'AA', 'TH') - ipa (str): IPA notation - example (str): Example word containing the phoneme - category (str): vowel, consonant, or diphthong
- **Check STT Service** (`tools.pronunciation_check_stt_service.get`): Check if the Brainiall Speech service is healthy and ready. Returns: dict with keys: - status (str): 'healthy' or error state - modelLoaded (bool): Whether the speech-recognition model is loaded - version (str): API version
