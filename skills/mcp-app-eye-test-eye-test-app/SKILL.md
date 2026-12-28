# Eye Test

Take real eye tests at true size in the chat, print eye charts and read a glasses prescription.

Hosted MCP server `https://eye-test.app/api/mcp`, listed in the official MCP registry as `app.eye-test/eye-test-app`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find an eye test** (`tools.eye_test_app_find_eye_tests.search`): Lists the eye tests and tools that fit what a person notices, such as blurry street signs, small print, bent lines or glare at night, or that match some words. Each entry says what it measures, what is needed and how long it takes. The window shows a street that changes with what is noticed and opens each test.
- **Distance vision test** (`tools.eye_test_app_test_distance_vision.get`): Opens a letter chart test in the app window, as an optician's wall chart does it: lines that get smaller, one eye at a time, with letters, numbers, the E or the C. The person first matches a bank card on the screen, so every letter has its true size. Afterwards it shows the smallest line read as 6/6 and 20/20 values.
- **Reading vision test** (`tools.eye_test_app_test_reading_vision.get`): Opens a reading card in the app window: eight paragraphs at true size, from large print to very small. The person taps the smallest one that is easy to read, and it is given as N and Jaeger size.
- **Near-sighted test** (`tools.eye_test_app_test_near_sightedness.get`): Opens a far point test in the app window: the person moves back from true-size letters without glasses and enters the distance where blur starts, for each eye. It gives the approximate lens power in dioptres that goes with that distance.
- **Astigmatism fan dial** (`tools.eye_test_app_test_astigmatism.get`): Opens a fan dial in the app window. The person taps the line that looks darkest, then a finer angle, then compares letters on red and green, for each eye. It gives the direction of the darkest line and its axis in degrees.
- **Amsler grid** (`tools.eye_test_app_check_amsler_grid.get`): Opens an Amsler grid with 5 mm squares in the app window. The person looks at the centre dot and marks squares where lines bend, blur or are missing, for each eye. It gives the marked squares and where they lie.
