# TS AI Code Editor 🚀

> **Next-Generation, Web-Based Multi-Language AI Code Editor** with built-in extension ecosystem, Monaco Editor (VS Code core engine), real-time code execution terminal, and AI Copilot assistant.

![TS AI Code Editor](https://img.shields.io/badge/Version-2.5.0-blue.svg) ![License](https://img.shields.io/badge/License-MIT-green.svg) ![React](https://img.shields.io/badge/Framework-React_18-cyan.svg) ![Vite](https://img.shields.io/badge/Bundler-Vite_8-purple.svg)

---

## 🌟 Key Features

### 1. Monaco Editor Core (VS Code Engine)
- **17+ Supported Languages**: JavaScript, TypeScript, Python, C++, Java, Go, Rust, HTML5, CSS3, SQL, PHP, Ruby, C#, Markdown, YAML, Shell/Bash.
- **Full IDE Features**: Minimap, line numbers, word wrap, bracket pair colorization, multi-theme selector, and side-by-side Git diff view.
- **7 Built-in Themes**: VS Code Dark+, Dracula, Synthwave '84, Monokai Pro, One Dark Pro, GitHub Dark & GitHub Light.

### 2. Built-in Extensions Ecosystem
Interactive Extension Store and Manager allowing live toggling:
- 🤖 **AI Copilot Pro**: Inline ghost suggestions, multi-turn AI coding chat, prompt presets, and bug auto-fix.
- ⚡ **Prettier Code Formatter**: 1-click code formatting across web and script languages.
- 🛡️ **ESLint & Real-Time Diagnostics**: Real-time syntax check highlights and error tooltips.
- 🎨 **Theme Extender Pack**: Switch between dark glass, Synthwave, Dracula, and high-contrast themes.
- ⌨️ **Vim Modal Emulator**: Toggle Vim modal keybindings.
- 📦 **Universal Code Snippets Pro**: 100+ production boilerplates for React, Python FastAPI, C++ DSA, and SQL.
- 🌐 **Live Web Server Preview**: Hot-reloading iframe preview for HTML/CSS/JS files.
- 📊 **Git History & Diff Tracker**: File modification badges, Git commit AI generator, side-by-side diff.

### 3. Smart AI Assistant Panel
- **Context-Aware AI Chatbot**: Analyze active file code, ask questions, request refactorings.
- **One-Click Quick Actions**:
  - `💡 Explain Code`: Line-by-line architecture breakdown.
  - `🐛 Auto-Fix Bugs`: Instant error patch with 1-click code application to file.
  - `⚡ Optimize Performance`: Time and space complexity optimization.
  - `🧪 Generate Unit Tests`: Automated unit test suite generator.
- **Custom AI Engine**: Configurable API Keys (OpenAI, Gemini, Anthropic) or Built-In Offline Engine mode.

### 4. Real Code Execution Engine & Terminal
- **JS / TS Output Capture**: Intercepts `console.log`, `console.error`, `console.warn`, and return values.
- **Python Execution Engine**: Evaluates `print()` statements, `f-strings`, math calculations, loops, and functions.
- **C++, Java, Go, Rust & SQL Output**: Evaluates output statements and SQL `SELECT` queries with formatted data tables.
- **Interactive Terminal CLI (`ts-cli>`)**: Supports `run`, `ls`, `cat <file>`, `clear`, and `help`.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 18, JavaScript (ES6+), HTML5, Vanilla Glassmorphism CSS
- **Code Editor Engine**: `@monaco-editor/react` (Microsoft Monaco Editor Core)
- **Icons**: `lucide-react`
- **Build Tool**: Vite 8

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation & Local Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ts-ai-code-editor.git
   cd ts-ai-code-editor
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`.

---

## 💻 Keyboard Shortcuts

| Shortcut | Description |
| :--- | :--- |
| `F5` | Run active code / Reload Web Preview |
| `Ctrl + S` | Save active file |
| `Ctrl + I` | Toggle AI Copilot Panel |
| `Ctrl + Shift + E` | Open File Explorer |
| `Ctrl + Shift + X` | Open Extensions Manager |
| `Ctrl + Shift + G` | Open Source Control (Git) |

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
