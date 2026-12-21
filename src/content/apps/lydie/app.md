---
title: Lydie
categories:
- Notes
- Knowledge Base
pricing: Free
platforms:
- Web
- macOS
storage:
- Local
- Cloud
offline: true
openSource: true
ai: false
plugins: false
api: false
collaboration: false
icon: ✍️
description: A writing app that operates over a folder of Markdown files or a hosted
  workspace, delivered as a unified React web and Electron desktop application. Currently
  in alpha for v2 as an open-source rebuild under AGPL-3.0.
features:
- Works directly with local Markdown file folders or a hosted workspace
- Unified React codebase powering both browser access and desktop shells
- Displays backlinks and linked notes in a side panel alongside the active writing
  view
- Built around an internal modular architecture of packages and built-in plugins
- Available as a no-account browser app at app.lydie.co and an unsigned macOS .dmg
  release
rating: 4.2
date: '2026-11-30'
website: '[https://app.lydie.co](https://app.lydie.co)'
github: https://github.com/lydiehq/lydie
links:
- url: '[https://app.lydie.co](https://app.lydie.co)'
  label: Official Website
- url: '[https://github.com/lydiehq/lydie](https://github.com/lydiehq/lydie)'
  label: GitHub
- url: https://github.com/lydiehq/lydie
  label: GitHub
tags:
- markdown
- writing
- notes
- electron
- react
- open-source
featured: false
screenshots: []
screenshotCaptions: []
---

Lydie is an open-source writing and note-taking application built from a single React codebase for both web and Electron desktop environments. In its v2 ground-up alpha rebuild, it can work over a local folder of Markdown files or against a hosted workspace, giving writers a connected view where essays and notes show linked references in an adjacent side panel.

It is designed for writers, thinkers, and developers who want plain Markdown files or a browser-accessible workspace without heavy enterprise overhead, and who are comfortable testing early alpha software with regular backups. Developers can also run and inspect the project locally using Bun 1.4 or later.

Key differentiators include its modular codebase split across core libraries in `packages/`, built-in features structured as internal plugins using `@lydie/plugin-api`, and web and desktop shells in `apps/`. Notably, while built-in capabilities are organized as internal plugins, third-party plugin loading is not yet supported and the plugin API remains experimental without sandboxing.

Typical workflows include drafting long-form essays or connected notes in Markdown, browsing incoming links beside the active text, trying the no-account web client at `app.lydie.co`, or building and running the repository locally for development and testing.
