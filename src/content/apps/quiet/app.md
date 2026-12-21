---
title: Quiet
categories:
- Notes
- Knowledge Base
- Whiteboard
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
api: true
collaboration: false
icon: 🤫
logo: /apps/quiet/logo.png
logo_url: https://quiet.md/apple-touch-icon.png
description: A fast, local-first native note-taking app built with Rust and GPUI that
  stores notes as plain Markdown and rich XML files with built-in whiteboards.
features:
- GPU-accelerated native UI built with Rust and GPUI for smooth 120 Hz performance
  even in one-million-character documents
- Local file storage using real OS folders and standard .md or .xml files with zero
  cloud lock-in
- Instant live Markdown formatting as you type headings, lists, checklists, and blockquotes
- Embedded infinite whiteboard canvas directly inside notes for sketching and visual
  thinking
- Full compatibility with Feishu (Lark) DocxXML format to preserve structure when
  pasting rich content
- Built-in CLI tool (`quiet`) and flexible syncing via iCloud, Git, or any file sync
  utility
rating: 4.8
date: '2026-12-01'
website: https://quiet.md/
github: https://github.com/s1dashu/quiet-md
links:
- url: https://quiet.md/
  label: Official Website
- url: https://github.com/s1dashu/quiet-md
  label: GitHub
tags:
- markdown
- local-first
- rust
- whiteboard
- open-source
- note-taking
featured: false
screenshots: []
screenshotCaptions: []
---

Quiet (quiet.md) is an open-source, local-first note-taking desktop application engineered from the ground up with Rust and the GPU-accelerated GPUI framework. Designed for writers, developers, and knowledge workers who value speed and data ownership, Quiet avoids heavy Electron or WebView wrappers to deliver ultra-low-latency typing—maintaining 5 ms frame times even inside massive, one-million-character documents.

Unlike proprietary cloud notebooks that trap your writing inside opaque databases, Quiet treats your file system as the single source of truth. Every folder in the sidebar corresponds to a real directory on your computer, and every note is saved directly as a human-readable `.md` file or rich `.xml` document. Because your data lives purely on disk without mandatory accounts or cloud servers, you can effortlessly back up or sync your workspace across macOS, Windows, and Linux using Git, iCloud, Syncthing, or any third-party sync tool.

Beyond plain text, Quiet blends structured writing with visual brainstorming by embedding whiteboards directly inside your notes. As you type standard Markdown syntax like headings, checklists, and quotes, the editor formats them seamlessly in real time. For rich document workflows, Quiet adopts the Feishu (Lark) DocxXML format, allowing users to copy and paste complex layouts from Feishu or web pages while keeping their original structure intact, alongside a companion `quiet` command-line tool for terminal-driven workflows.
