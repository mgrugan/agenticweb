# Typing Test App

Type a test in the chat, see your slowest keys, and learn touch typing lesson by lesson.

Hosted MCP server `https://typing-test.app/api/mcp`, listed in the official MCP registry as `app.typing-test/typing-test-app`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Typing test** (`tools.typing_test_app_start_typing_test.get`): Opens a typing test in the app window, with random text or with a text of the user's own. After the run it shows net and gross words per minute, accuracy, the slowest keys on a keyboard map, a drill for those keys and a certificate of the run. The score exists only once the user has typed.
- **10-key number pad test** (`tools.typing_test_app_start_number_pad_test.get`): Opens a 10-key test in the app window: numbers on a paper tape, typed on the number pad with Enter after each. Afterwards it shows keystrokes per hour (KPH), net KPH, accuracy and how many numbers were right.
- **Data entry test** (`tools.typing_test_app_start_data_entry_test.get`): Opens a data entry test in the app window: made-up customer orders are typed into a form with ten fields. Afterwards it shows keystrokes per hour (KPH), net KPH, field accuracy for names, addresses and numbers, and the field missed most.
- **Code typing test** (`tools.typing_test_app_start_code_typing_test.get`): Opens a typing test on short programs in the app window. Afterwards it shows words per minute on code, accuracy on letters and on symbols, and the symbols missed most.
- **Alphabet typing test** (`tools.typing_test_app_start_alphabet_test.get`): Opens a race through the alphabet in the app window. Afterwards it shows the time in seconds, letters per second, wrong keys and the slowest steps from letter to letter.
- **Calculate typing speed** (`tools.typing_test_app_calculate_typing_speed.get`): Works out typing speed from what was typed and the time it took: net and gross words per minute, characters per minute and keystrokes per hour, with the working.
