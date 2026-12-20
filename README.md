# ShadowSpeak

<div align="center">

[![Live Site](https://img.shields.io/badge/Live-GitHub%20Pages-10B981?style=for-the-badge)](https://tryomar.github.io/ShadowSpeak/)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/tcbEqssNUd)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/TryOmar/ShadowSpeak)

[Live App](https://tryomar.github.io/ShadowSpeak/) • [Privacy Policy](https://tryomar.github.io/ShadowSpeak/privacy.html) • [Discord](https://discord.gg/tcbEqssNUd) • [Support](https://buymeacoffee.com/tryomar)

</div>

A free, ad-free, local-first shadowing practice tool for improving pronunciation in English (LTR) and Arabic (RTL) through interactive text-to-speech, word highlighting, and in-browser voice recording.

## Monorepo Layout

```text
shadow-speak/
├── website/                  # Zero-build static web app & privacy.html (GitHub Pages)
├── discord/                  # Modular Discord server architect scripts & preferences
├── marketing/                # Launch assets, scripts, and thumbnails
├── .github/workflows/        # CI syntax checks & GitHub Pages deployment
├── .gitignore
├── shadow-speak.code-workspace
└── README.md
```

## Features

- **Multi-language (Arabic RTL & English LTR):** Automatic direction detection with natural Web Speech API voices (Microsoft Edge recommended).
- **Listen, Shadow, Record, Compare:** Real-time word highlighting, sentence-by-sentence playback, auto-recording after each sentence, and instant playback comparison.
- **Controls & Stats:** Speed and pitch controls (0.5x to 2.0x), voice search, Play All / Play My Voice, sentence count, word count, and practice timer.

## Free, Privacy & Local-First

- **Free & Ad-Free:** No accounts, no tracking database, no external backend.
- **Local-First Audio:** Voice recordings stay in your browser session only. See [`website/privacy.html`](website/privacy.html).

## Contributing & Support

- **Contributions:** Ideas and pull requests are welcome. Please reach out on [Discord](https://discord.gg/tcbEqssNUd) first to align on scope before opening large PRs.
- **Support:** Help keep ShadowSpeak free and maintained on [Buy Me a Coffee](https://buymeacoffee.com/tryomar). Supporters receive the `Supporter` Discord role and optional listing on the supporters wall (added manually after donating).

## Links

- **Live App:** https://tryomar.github.io/ShadowSpeak/
- **Privacy Policy:** https://tryomar.github.io/ShadowSpeak/privacy.html
- **Discord:** https://discord.gg/tcbEqssNUd
- **Feedback Form:** https://forms.gle/MyJms2Y4A3pzaFS97
- **GitHub:** https://github.com/TryOmar/ShadowSpeak
- **Support:** https://buymeacoffee.com/tryomar
