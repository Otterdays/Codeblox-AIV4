# CodeBlox-IDE

> **⚠️ PRESERVATION**: Append or amend only — never delete content from this document.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Tauri](https://img.shields.io/badge/Tauri-2.0-24C8DB?logo=tauri)](https://tauri.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)

**An AI-powered desktop IDE** — v4 of my journey to build a dev environment that actually feels right.

---

## The Journey

This is my **fourth attempt** at crafting an AI-native development environment. Each iteration has taught me what matters: minimal bloat, maximal performance, and a UI that doesn't fight you. CodeBlox-IDE is where those lessons land.

## The Vision

CodeBlox-IDE aims to challenge the likes of Cursor, Claude Code, Codex, and OpenCode. We're tackling the persistent problems developers face with current AI-integrated tools — UI bugginess, tool inconsistency, and cognitive overhead — to create an experience that's smoother, smarter, and more delightful to use.

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Editor | Monaco Editor |
| Desktop | Tauri v2 (Rust) |
| AI | *Phase 3 — coming soon* |

## Quick Start

**Prerequisites:** Node.js 20+, Rust, pnpm/npm

```bash
# Install dependencies
npm install

# Run in dev mode (web)
npm run dev

# Build desktop app (.exe on Windows)
npx tauri build
```

Or use the batch scripts on Windows: `launch.bat` (dev) / `build.bat` (desktop build).

## Why CodeBlox?

*✨ Core problems we're fixing — coming soon ✨*

## Behind the Code

CodeBlox-IDE is architected and developed with **Antigravity/Gemini 3.1 Pro (High)** — a "Game Developer" mindset emphasizing minimal bloat, maximal performance, and extreme visual polish.

---

*Let's build something amazing.*
