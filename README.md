# Goosekit — 50 Free Tools (Chrome Extension)

> Quick access to 50 free online tools from your browser toolbar.

## Chrome Web Store Listing

**Title:** Goosekit — 50 Free Tools

**Short Description:**
Quick access to 50 free online tools: image compressor, PDF merge, chart maker, QR code, color picker, JSON formatter, and more.

**Detailed Description:**

Goosekit puts 50 essential web tools one click away. No sign-ups, no ads — just fast, free utilities that run in your browser.

**🖼️ Image Tools** — Compress, resize, crop images. Convert SVG to PNG, generate favicons, remove backgrounds, and more.

**📝 Text Tools** — Word counter, markdown preview, lorem ipsum generator, text case converter, online notepad.

**💻 Developer Tools** — JSON formatter, Base64 encoder, regex tester, diff checker, JWT decoder, cURL to code, SQL formatter, CSS tools, and 10+ more.

**📈 Productivity** — QR code generator, Pomodoro timer, PDF merge, OG preview, IP lookup, text-to-speech.

**🎨 Design** — Color picker, palette generator, chart maker.

**🔢 Math & Utility** — Percentage calculator, unit converter, UUID generator, password generator, Unix timestamp converter.

**Features:**
- ⚡ Instant search to find any tool
- 🏷️ Category filters (Image, Text, Dev, Productivity, Design, Math)
- 🌙 Beautiful dark theme
- 🚀 Zero permissions required — just opens goosekit.dev in a new tab
- 💯 100% free, no account needed

**Category:** Productivity

**Keywords:** tools, utilities, developer tools, JSON formatter, image compressor, QR code, color picker, PDF merge, base64, regex, password generator, unit converter, free tools

## Installation (Developer Mode)

1. Clone or download this directory
2. Run `python3 generate_icons.py` to create placeholder icons
3. Open `chrome://extensions/` in Chrome
4. Enable "Developer mode" (top right)
5. Click "Load unpacked" and select this directory
6. The Goosekit icon appears in your toolbar!

## Project Structure

```
├── manifest.json          # Chrome MV3 manifest
├── popup.html             # Extension popup (UI + styles)
├── popup.js               # Tool data, search, category filtering
├── icons/                 # Extension icons (16, 48, 128px)
├── generate_icons.py      # Script to generate placeholder icons
└── README.md              # This file
```

## License

MIT
