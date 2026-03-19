# ARCHITECTURE

> **⚠️ ATTENTION**: No information should ever be removed or deleted from this document. Everything needs to be chronicled and documented forever.

## High-Level Project Structure
- **/src**: Next.js (App Router) frontend. Contains React components, styling (`globals.css`), and UI logic.
- **/src-tauri**: Rust backend. This handles the core desktop application window, filesystem access, and system-level operations.
- **/DOCS**: Global documentation and tracker files (KISS, DOTI methodology).

## Functional Logic
- **UI Render**: Next.js outputs a static HTML export (`out/` directory), which is served as the frontend inside a lightweight Webview window managed by Tauri.
- **Communication**: Frontend communicates with the native filesystem and OS via the `@tauri-apps/api` invoke commands, minimizing resource bloat compared to Electron's IPC bridge.

## Core Technologies
- **Desktop Framework**: Tauri v2
- **Frontend**: Next.js (Static Export), React, TypeScript
- **Styling**: TailwindCSS 4
- **Code Engine**: Monaco Editor
- **Backend/Native Core Plugins**: Rust `fs`, `dialog` `serde_json`
