# Morse Code Translator

Translate text to Morse code and back, get the sound as audio, and get the alphabet.

Hosted MCP server `https://morsecodetranslator.com/mcp/`, listed in the official MCP registry as `com.morsecodetranslator/mcp-server`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Text to Morse code** (`developer.mcp_server_text_to_morse.get`): Translates text into International Morse code (letters A-Z, digits 0-9 and common punctuation). Returns the code with "." and "-", one space between letters and " / " between words, lists any characters that have no Morse code, and gives a link to the translator on morsecodetranslator.com with the code filled in.
- **Morse code audio** (`developer.mcp_server_morse_audio.get`): Translates text into International Morse code and returns the sound as a WAV audio file (8 kHz mono), with the code as text and a link to the translator on morsecodetranslator.com. Choose the speed in words per minute (5-40, default 20) and the tone in hertz (300-1000, default 600). The sound can be at most 60 seconds long: use a higher speed or a shorter text for more.
- **Morse code alphabet** (`developer.mcp_server_morse_alphabet.get`): Returns the International Morse code chart: the letters A-Z, the digits 0-9 and punctuation, each with its code.
