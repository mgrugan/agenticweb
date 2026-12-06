# 網頁動畫工具箱

網頁動畫工具箱：CSS 動畫、easing、影片壓縮與互動設計。台灣繁體中文 MCP 工具。

Hosted MCP server `https://motion.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/motion`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **產生 CSS cubic-bezier 緩動曲線** (`tools.motion_generate_easing.get`): 產生 CSS cubic-bezier 緩動曲線：用名稱（easeOutCubic、easeInOutBack、materialStandard 等 32 種）或四個控制點，回傳 CSS、Web Animations API 範例與取樣點。
- **把彈簧物理參數** (`tools.motion_spring_to_css_linear.get`): 把彈簧物理參數（stiffness、damping、mass）模擬後轉成 CSS linear() 緩動函式與建議時間。
- **產生網頁背景影片壓縮的 ffmpeg 指令** (`tools.motion_web_video_ffmpeg.get`): 產生網頁背景影片壓縮的 ffmpeg 指令（H.264、VP9、AV1、poster）與 HTML video 語法。
- **網頁動畫功能瀏覽器支援版本** (`tools.motion_animation_browser_support.get`): 網頁動畫功能瀏覽器支援版本：View Transitions、捲動驅動動畫、linear()、@starting-style、Web Animations API。
- **網頁動畫無障礙與效能檢查清單** (`tools.motion_animation_a11y_checklist.get`): 網頁動畫無障礙與效能檢查清單（WCAG 2.2.2、2.3.1、2.3.3、prefers-reduced-motion、CLS、LCP），附全站減少動態 CSS。
- **比較網頁動畫工具** (`tools.motion_compare_animation_libraries.get`): 比較網頁動畫工具：CSS、Web Animations API、GSAP、Motion、Anime.js、Lottie、Rive、Three.js、Lenis 的授權與適用情境。
