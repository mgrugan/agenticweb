# Hiragana Chart

Hiragana and katakana with stroke order drawn live, cards, writing practice and PDF sheets.

Hosted MCP server `https://hiraganachart.app/api/mcp`, listed in the official MCP registry as `app.hiraganachart/hiraganachart-app`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Hiragana chart** (`tools.hiraganachart_app_show_kana_chart.get`): Opens the hiragana or katakana chart with the sound of every letter. A letter pressed in the window opens with its stroke order. Shows the 46 basic letters, the 25 with ten ten or maru, or the 33 combinations, in a-i-u-e-o order or grouped by look-alikes, with memory pictures or filtered by shape.
- **Letters that look alike** (`tools.hiraganachart_app_compare_similar_kana.get`): Puts two to six hiragana or katakana letters side by side, with the stroke that tells each one apart in red and the rule in one line. One letter brings the letters it is usually mixed up with. Without letters it opens a well-known group, with all the others to pick from.
- **Hiragana flash cards and test** (`tools.hiraganachart_app_practice_kana_cards.get`): Opens flash cards the user plays in the window: the letter is shown and the user types its sound, picks it from four, or turns the card. Can run as a timed test of every card once, or as many as possible in 60 seconds. The score and the missed letters arrive after the run.
- **Hiragana writing practice** (`tools.hiraganachart_app_practice_kana_writing.get`): Opens a writing square where the user draws letters stroke by stroke with a finger, pen or mouse. Each stroke is checked for its start, direction, length and shape. Takes single letters or a whole word, which is written letter by letter.
- **Hiragana practice sheet (PDF)** (`tools.hiraganachart_app_make_kana_practice_sheet.get`): Makes a printable practice sheet as a PDF: rows to trace, the stroke order step by step, blank writing squares, or the chart on one page. Takes the letters of a word or a name, whole rows of the chart, or both. Paper, squares in a row, grey copies and the name line can be set.
- **Hiragana reading practice** (`tools.hiraganachart_app_read_in_kana.get`): Gives words, sentences or a short story written only in hiragana, one line at a time, with romaji and meaning hidden until asked for. Words and sentences can use only the rows the user already knows. The stories: neko (The cat and the fish), ame (A rainy day), umi (The sea in summer), yuki (The snowman), niwa (Grandma’s garden).
