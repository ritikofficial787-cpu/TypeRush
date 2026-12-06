<div align="center">

<img src="assets/banner.svg" alt="TypeRush — Test Your Speed. Master Every Keystroke." width="100%" />

<br />
<br />

<h3>Test Your Speed. Master Every Keystroke.</h3>

<p>
  A minimalistic, customizable typing speed test web &amp; Windows desktop application built with pure <strong>HTML5</strong>, <strong>CSS3</strong>, <strong>Vanilla JavaScript</strong>, and <strong>Electron.js</strong>.
</p>

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="Vanilla JavaScript" />
  <img src="https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white" alt="Electron.js" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/electron--builder-1E1E1E?style=for-the-badge&logo=electron&logoColor=e2b714" alt="electron-builder" />
  <img src="https://img.shields.io/badge/License-MIT-e2b714?style=for-the-badge" alt="MIT License" />
</p>

<p>
  <a href="https://github.com/ritikofficial787-cpu/TypeRush/releases/latest/download/TypeRush.Setup.1.0.0.exe">
    <img src="https://img.shields.io/badge/Download_for_Windows_(.exe)-ffbe3b?style=for-the-badge&logo=windows&logoColor=111111" alt="Download TypeRush for Windows" />
  </a>
</p>

<p>
  <a href="https://github.com/ritikofficial787-cpu/TypeRush/releases/latest/download/TypeRush.Setup.1.0.0.exe">Download App</a> •
  <a href="#live-demo">Live Demo</a> •
  <a href="#features">Features</a> •
  <a href="#screenshots">Screenshots</a> •
  <a href="#installation-run-from-source">Installation</a> •
  <a href="#desktop-application-windows-installer">Build from Source</a>
</p>

</div>

---

## Live Demo

<div align="center">
  <img src="assets/demo.gif" alt="TypeRush Live Typing Test & Results Demo" width="880" />
</div>

---

## About TypeRush

**TypeRush** is a modern, distraction-free typing speed testing application engineered to help developers, writers, and everyday typists measure and improve their typing speed (**WPM**) and **accuracy**.

Built completely without frontend frameworks, databases, or backend dependencies, TypeRush runs smoothly in any modern browser and as a **100% offline Windows desktop application** powered by **Electron.js**, storing settings, themes, personal bests, and practice history locally via `localStorage`.

---

## Features

### Typing Engine & Test Modes
- **Real-Time Metrics**: Live calculation of **Words Per Minute (WPM)**, **Raw WPM**, **Accuracy (%)**, **Consistency (%)**, and character breakdown (`correct / incorrect / extra / missed`).
- **5 Test Modes**:
  - `time`: `15s`, `30s`, `60s`, `120s`, or custom duration (`5–600s`)
  - `words`: `10`, `25`, `50`, `100`, or custom word count (`5–500`)
  - `quote`: `all`, `short`, `medium`, `long`, `thicc` + searchable quote picker
  - `zen`: Free-form distraction-free typing (`Shift + Enter` to finish)
  - `custom`: Paste your own custom practice text with optional word randomization
- **Modifiers & Languages**: `@ punctuation`, `# numbers`, and 7 built-in word sets (`english`, `english 1k`, `code javascript`, `code python`, `spanish`, `french`, `german`).
- **Smart Input Feedback**: Smooth 3-line word scrolling, animated caret (`line`, `block`, `outline`, `underline`, `off`), typo indicators (`below` / `replace`), Caps Lock warning, Focus Mode dimming, start-typing mechanical audio, and Web Audio synthesized keystroke sounds.

### 3D Mechanical Keyboard Tester
- **Interactive 75% 3D Keyboard**: Tilted sculpted mechanical keyboard (`84` keys) with selectable chassis finishes (`bronze`, `obsidian`, `theme`), `3d tilt` / `top view` angle toggle, and sound toggle.
- **Dual Input & Live Display**: Click any on-screen keycap or press keys on your physical keyboard to animate the 3D keycap and show live typed output, key/code inspection, recent key chips, and tested key count on the live display screen.

### Results & Performance Tracking
- **Interactive Canvas Chart**: HiDPI `<canvas>` plotting per-second **WPM**, **Raw WPM**, **Burst**, and **Error (`×`)** markers with interactive series toggles, axis scaling, and hover tooltips.
- **Post-Test Tools**: Review **Words History**, watch keystroke **Test Replay**, drill missed words with **Practice Missed Words**, or download a styled **PNG Result Card**.
- **Practice History & Local Profile**: Tracks every completed session locally by **date**, **time**, **duration**, **WPM**, **accuracy**, **mode**, and **language** with date filtering and sorting, alongside optional local account XP/level progression and Personal Bests.

### Themes, Command Line & Desktop Support
- **Command Line (`Esc` or `Ctrl + Shift + P`)**: Keyboard-navigable command palette with **live theme preview**.
- **24 Built-In Themes + Custom Editor**: Includes `typerush studio` (signature default), `serika dark`, `dracula`, `nord`, `catppuccin`, `gruvbox dark`, `monokai`, `onedark`, `rose pine`, `vscode`, `solarized dark`, `matrix`, and more.
- **Electron Desktop Application**: Secure `BrowserWindow` (`contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`), hidden menu bar, minimum window size (`640×520`), custom TypeRush keycap icon, and full offline functionality.

---

## Screenshots

<div align="center">

### Typing Test View
<img src="assets/screenshot-home.png" alt="TypeRush Typing Test View" width="840" />

<br />

### 3D Mechanical Keyboard Tester
<img src="assets/screenshot-keyboard.png" alt="TypeRush 3D Mechanical Keyboard Tester" width="840" />

<br />

### Results Screen & Performance Chart
<img src="assets/screenshot-results.png" alt="TypeRush Results & WPM Chart" width="840" />

<br />

### Practice History by Date
<img src="assets/screenshot-history.png" alt="TypeRush Practice History by Date" width="840" />

<br />

### Settings & 24+ Color Themes
<img src="assets/screenshot-themes.png" alt="TypeRush Theme Presets" width="840" />

</div>

---

## Technologies Used

| Technology | Role |
| :--- | :--- |
| **HTML5** | Semantic multi-view application structure & accessible markup |
| **CSS3** | Responsive CSS Grid layout, CSS custom property theming, 3D keycaps & focus animations |
| **Vanilla JavaScript** | Typing engine, WPM/accuracy math, Canvas 2D charts, 3D keyboard controller, Web Audio synthesis |
| **Electron.js** | Cross-platform desktop shell (`BrowserWindow`, single-instance lock, security sandbox) |
| **Node.js** | Electron runtime & build tooling |
| **electron-builder** | Windows NSIS desktop installer packaging |

---

## Download Desktop App (No Coding Required)

Want to install **TypeRush** directly on your Windows PC without cloning or running commands?

1. Click **[Download TypeRush Setup 1.0.0.exe](https://github.com/ritikofficial787-cpu/TypeRush/releases/latest/download/TypeRush.Setup.1.0.0.exe)** (or browse [Releases](https://github.com/ritikofficial787-cpu/TypeRush/releases/latest)).
2. Double-click the downloaded `.exe` installer *(if Windows SmartScreen appears, click **More info** -> **Run anyway**)*.
3. Launch **TypeRush** from your Desktop or Start Menu shortcut — works **100% offline**.

---

## Installation (Run from Source)

Clone the repository and run **TypeRush** locally:

```bash
git clone https://github.com/ritikofficial787-cpu/TypeRush.git
cd TypeRush
npm install
npm start
```

> **Note:** To run TypeRush purely as a web app without Electron, open `index.html` in any modern browser or serve the directory with any static file server.

---

## Desktop Application (Windows Installer)

Build the standalone Windows NSIS installer using `electron-builder`:

```bash
npm run dist
```

Once complete, the installer is generated at:

```text
dist/TypeRush Setup 1.0.0.exe
```

You can run `TypeRush Setup 1.0.0.exe` on any Windows x64 machine to install **TypeRush** with Desktop and Start Menu shortcuts — no Node.js installation or internet connection required.

---

## Project Structure

```text
TypeRush/
├── assets/
│   ├── banner.svg              # Animated README hero banner
│   ├── data.js                 # Word lists, quotes, themes & settings schema
│   ├── demo.gif                # Animated desktop app walkthrough
│   ├── icon.ico                # Multi-resolution Windows app & installer icon
│   ├── icon.png                # 256×256 PNG application icon
│   ├── logo.svg                # TypeRush keycap vector logo
│   ├── screenshot-history.png  # Practice history screenshot
│   ├── screenshot-home.png     # Typing test screenshot
│   ├── screenshot-keyboard.png # 3D mechanical keyboard screenshot
│   ├── screenshot-results.png  # Results & chart screenshot
│   ├── screenshot-themes.png   # Settings & themes screenshot
│   └── start-sound.wav         # Mechanical key press audio asset
├── .gitignore                  # Excludes node_modules/, dist/, build/, logs & env files
├── index.html                  # Main application HTML
├── LICENSE                     # MIT License
├── main.js                     # Electron main process & BrowserWindow configuration
├── package.json                # Project metadata, scripts & electron-builder config
├── package-lock.json           # Locked dependency tree
├── README.md                   # Project documentation
├── script.js                   # Core typing engine, charts, 3D keyboard & UI controller
└── style.css                   # Theme tokens, layout, 3D keyboard & responsive styles
```

---

## License & Credits

- **License**: Distributed under the [MIT License](LICENSE).
- **Author**: **Ritik Singh** ([@ritikofficial787-cpu](https://github.com/ritikofficial787-cpu))
