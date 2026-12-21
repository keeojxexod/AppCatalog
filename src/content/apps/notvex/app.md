---
title: Notvex
categories:
- Notes
- Knowledge Base
pricing: Free
platforms:
- Windows
- macOS
- Linux
storage:
- Local
offline: true
openSource: true
ai: false
plugins: false
api: false
collaboration: false
icon: 🔒
logo: /apps/notvex/logo.png
description: Notvex is a fully-local, zero-knowledge encrypted Markdown notes application
  with no accounts, servers, or cloud sync.
features:
- 100% local operation with zero cloud sync or server storage
- Dual-layer encryption using SQLCipher (AES-256) and XChaCha20-Poly1305
- Argon2id key derivation calibrated to your device hardware
- Markdown editor with live preview, formatting toolbar, and find-in-note
- Command palette for rapid navigation and command execution
- Portable `.nvx` vault files with password protection and 24-word recovery keys
rating: 4.8
date: '2026-03-30'
website: https://notvex.vercel.app/
github: https://github.com/GFrancV/notvex
links:
- url: https://notvex.vercel.app/
  label: Official Website
- url: https://github.com/GFrancV/notvex
  label: GitHub
- url: https://notvex.vercel.app/docs/getting-started
  label: Documentation
tags:
- markdown
- local-first
- encryption
- security
- notes
featured: false
screenshots:
- /apps/notvex/screenshot-1.jpg
- /apps/notvex/screenshot-2.jpg
- /apps/notvex/screenshot-3.jpg
- /apps/notvex/screenshot-4.jpg
screenshotCaptions:
- Notvex interface overview
- Notvex interface overview
- Notvex interface overview
- Notvex interface overview
remoteScreenshots:
- https://img.alternativeto.net/s/1200x1200/jpeg/notvex_355793_full.png
- https://img.alternativeto.net/s/1200x1200/jpeg/notvex_219082_full.png
- https://img.alternativeto.net/s/1200x1200/jpeg/notvex_171983_full.png
- https://img.alternativeto.net/s/1200x1200/jpeg/notvex_917213_full.png
verifiedLinks:
- https://alternativeto.net/software/notvex/about/
---

Notvex is a secure, desktop-focused note-taking application designed for individuals who prioritize data privacy and local control. Built around the concept of self-contained vaults, Notvex stores all notes in a single encrypted `.nvx` file directly on your disk, ensuring that your data never touches a remote server or requires an online account.

Targeting privacy-conscious users, writers, and developers who live in their text editors, Notvex combines a streamlined Markdown editing experience with robust, enterprise-grade cryptography. The application implements a dual-layer security model where the entire database is encrypted with SQLCipher (AES-256), and individual note contents and titles are further secured using XChaCha20-Poly1305. Master keys are derived using memory-hard Argon2id and remain strictly in non-swappable system memory while the vault is unlocked.

Key workflows include managing multiple portable vaults, organizing thoughts with color-coded tags, utilizing a lightning-fast command palette (`Ctrl+K`/`Cmd+K`), and exporting or importing standard Markdown files with YAML front matter. With complete open-source transparency under the AGPL-3.0 license, zero telemetry, and built-in backup safeguards during file upgrades, Notvex offers a uncompromisingly private environment for your personal knowledge base.
