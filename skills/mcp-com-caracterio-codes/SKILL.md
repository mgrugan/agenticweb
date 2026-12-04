# Caracterio

Roman numerals, Morse code, binary and hex, Caesar cipher, NATO alphabet, Unicode fancy text.

Hosted MCP server `https://caracterio.com/api/mcp`, listed in the official MCP registry as `com.caracterio/codes`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Morse code translator** (`developer.codes_translate_morse_code.get`): Translate text to International Morse code (ITU-R M.1677-1: letters separated by a space, words by ' / ') or Morse code to text, detected from the input. Returns the length in dot units and in seconds at the given speed, and the characters with no Morse code.
- **Binary and hex translator** (`developer.codes_translate_binary.get`): Encode text as UTF-8 bytes in binary (8 bits per byte) and hexadecimal, or decode binary or hexadecimal back to text. 'auto' decodes input made only of 0, 1 and spaces, and encodes anything else.
- **Caesar cipher** (`developer.codes_caesar_cipher.get`): Encode or decode a message with the Caesar cipher (each Latin letter moved by a fixed shift, ROT13 = 13), or crack it by listing its 25 possible readings. Case and punctuation are kept; accented letters are reduced to their base letter.
- **NATO phonetic alphabet** (`developer.codes_spell_nato_alphabet.get`): Spell a text with the ICAO / NATO spelling alphabet (Alfa, Bravo, Charlie...), with the ICAO pronunciation of each word and figure (TREE, FIFE, NIN ER).
- **Fancy text (Unicode styles)** (`developer.codes_style_text.get`): Rewrite text with Unicode characters that look bold, italic, cursive, gothic, double-struck, circled, upside down and more, to paste where fonts cannot be chosen. Styles: bold, italic, boldItalic, script, boldScript, fraktur, boldFraktur, doubleStruck, sans, sansBold, sansItalic, sansBoldItalic, monospace, smallCaps, circled, circledNegative, squared, squaredNegative, fullwidth, upsideDown, strike, underline, slash. Without a style, returns all of them. Screen readers may not read these characters as letters.
- **Russian to Latin (passport)** (`developer.codes_transliterate_russian.get`): Write Russian Cyrillic text in Latin letters with the ICAO Doc 9303 table used in passports (Ж ZH, Х KH, Щ SHCH, Ю IU, Я IA).
