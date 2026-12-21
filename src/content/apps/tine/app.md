---
title: Tine
categories:
- Notes
- Knowledge Base
- Tasks
- Journaling
- Databases
pricing: Free
platforms:
- Windows
- macOS
- Linux
- iOS
- Android
storage:
- Local
- Local-first
offline: true
openSource: true
ai: false
plugins: false
api: true
collaboration: false
icon: 🌿
logo: /apps/tine/logo.svg
logo_url: https://tine.page/favicon.svg
description: Tine is a fast, local-first, open-source outliner built with Rust and
  SolidJS that reads and writes the exact same Markdown graph as Logseq with zero
  lock-in.
features:
- Full compatibility with Logseq's on-disk Markdown graph layout (journals/, pages/,
  assets/, and config.edn) with no import or export required
- High-performance architecture powered by a pure-Rust parsing/indexing core, Tauri
  shell, and fine-grained reactive SolidJS frontend
- 2-D Sheets views that turn ordinary outline branches into live tables, Kanban boards,
  and grids stored as plain block properties
- Multi-pane split workspace with draggable, pinnable tabs, keyboard navigation, and
  persistent window layouts
- Global quick-capture popup window (`tine --capture`) for jotting notes directly
  into your graph from anywhere on your desktop
- Built-in Git integration, margin comments, PDF annotation, queries, and HTML static
  site/page publishing
- Cross-platform native availability across Linux, macOS, Windows, iOS, and Android
rating: 4.8
date: '2026-11-24'
website: https://tine.page/
github: https://github.com/martinkoutecky/tine
links:
- url: https://tine.page/
  label: Official Website
- url: https://github.com/martinkoutecky/tine
  label: GitHub
- url: https://tine.page/demo/
  label: Documentation
tags:
- outliner
- logseq
- markdown
- local-first
- rust
- knowledge-base
featured: false
screenshots:
- /apps/tine/screenshot-1.png
remoteScreenshots:
- https://tine.page/img/dark.png
screenshotCaptions:
- Tine's journals feed and outliner interface in dark mode
verifiedLinks:
- https://alternativeto.net/software/tine-2-0/about/
---

Tine is a high-speed, local-first outliner and personal knowledge management tool designed to be 100% compatible with Logseq's Markdown graph format. Rather than acting as a walled garden or requiring data migration, Tine operates directly on standard `journals/`, `pages/`, `assets/`, and `logseq/config.edn` directories. Users can point Tine at an existing Logseq graph and seamlessly alternate between both applications on the exact same plain-text files without import/export steps or sync churn.

Engineered from the ground up to eliminate the lag associated with large Electron-based graphs, Tine pairs a lightweight Tauri shell and a pure-Rust indexing core with a SolidJS frontend that avoids virtual DOM diffing. Keystrokes update a live in-memory block tree instantaneously, while whole-graph operations such as full-text search, backlinks, and queries read from an in-memory cache. This architecture delivers snappy responsiveness across desktop (Linux, macOS, Windows) and mobile (iOS, Android) devices.

Beyond core daily journaling, bidirectional linking, task management, and PDF annotation, Tine introduces thoughtful workflow enhancements that remain backwards-compatible with plain Markdown. Its Sheets feature lets users view and edit any outline branch as a structured 2-D table, board, or grid using harmless `tine.*` block properties. Power users also benefit from split-pane tabbed browsing, a global quick-capture shortcut, built-in Git versioning, a writable CLI, and one-click HTML export for publishing pages or entire graphs.
