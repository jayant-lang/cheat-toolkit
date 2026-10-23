# Cluely Clone

An AI-powered desktop assistant for Windows that acts as an invisible meeting companion, providing real-time transcription, insights, and support during calls, interviews, and technical discussions.

## Features (Phase 1)

- ✅ **Transparent overlay window** that stays on top of all applications
- ✅ **System tray integration** for discreet background operation
- ✅ **Auto-launch on Windows startup** (configurable)
- ✅ **Global hotkey support** for quick access
- ✅ **Click-through mode** for unobtrusive overlay
- ✅ **Single-instance lock** to prevent multiple app instances

## Tech Stack

- **Electron 29** with native ESM support
- **React 18** with TypeScript
- **Vite 5** for fast builds and HMR
- **electron-vite** for streamlined main/preload/renderer bundling
- **electron-builder** for Windows packaging
- **pnpm workspaces** for monorepo structure

## Prerequisites

- Node.js >= 22.0.0
- pnpm >= 9.0.0

## Installation

```bash
# Install dependencies
pnpm install
```

## Development

```bash
# Run in development mode with hot reload
pnpm dev
```

## Building

```bash
# Build for production
pnpm build

# Package for Windows
pnpm dist
```

## Project Structure

```
├── apps/
│   └── desktop/              # Electron desktop app
│       ├── src/
│       │   ├── main/         # Main process (Node.js)
│       │   ├── preload/      # Preload script (IPC bridge)
│       │   └── renderer/     # React renderer (UI)
│       ├── resources/        # Icons and assets
│       └── electron.vite.config.ts
├── packages/                 # Shared packages (future)
├── pnpm-workspace.yaml
└── package.json
```

## Security

This app follows Electron security best practices:
- Context isolation enabled
- Sandbox enabled
- Node integration disabled in renderer
- Strict Content Security Policy
- Typed IPC bridge via preload script

## Roadmap

- [ ] Phase 2: Audio capture & real-time transcription
- [ ] Phase 3: AI orchestration & retrieval-augmented reasoning
- [ ] Phase 4: Knowledge base integration
- [ ] Phase 5: Meeting assistant UX & insights
- [ ] Phase 6: Security hardening & auto-updates

## License

MIT
