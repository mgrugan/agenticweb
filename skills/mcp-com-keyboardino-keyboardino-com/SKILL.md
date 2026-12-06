# Keyboardino

Keyboard tester, typing test, key codes, layouts, switches and a build planner.

Hosted MCP server `https://keyboardino.com/api/mcp`, listed in the official MCP registry as `com.keyboardino/keyboardino-com`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Keyboard tester** (`tools.keyboardino_com_open_keyboard_tester.get`): Opens a keyboard tester for a board layout such as ANSI US or ISO UK. Each key lights up when the keyboard registers it, and the tester counts the keys received. Returns the board's keys and labels.
- **Typing test** (`tools.keyboardino_com_start_typing_test.get`): Starts a timed typing test of 30, 60 or 120 seconds and returns its words from the website's English word list. The test reports words per minute, accuracy and errors when time is up.
- **Rollover test** (`tools.keyboardino_com_check_rollover.get`): Opens a rollover test that shows the keys held down at once and the largest number of keys the keyboard registered together. Returns a full-size ANSI board with no inputs needed.
- **Keyboard layout** (`tools.keyboardino_com_get_layout.get`): Returns the key map of a keyboard layout with plain, Shift and AltGr characters, and the website's notes on it. Layouts include QWERTY, AZERTY, QWERTZ, Dvorak, Colemak, Workman and regional layouts.
- **Compare layouts** (`tools.keyboardino_com_compare_layouts.get`): Compares two keyboard layouts and returns the keys that type different characters. Adds the website's example-text counts of home-row use and same-finger letter pairs for each. QWERTY and Dvorak without names.
- **Find switches** (`tools.keyboardino_com_find_switches.search`): Finds keyboard switches in the website's catalog by feel, actuation force and sound recordings, and returns their specifications. A force matches switches that list a value within 10 gf of it, and a set that offers several feels is listed under each of them.
