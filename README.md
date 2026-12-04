# Bigpicture Metadata Browser

A standalone explorer for Bigpicture MSMdad and XSD schemas — browse entities and attributes and export your selection as JSON. Originally developed as a byproduct of the bpmetrics task; it is not functionally tied to it.

## Features

- Parse and visualize MSMdad XML schemas
- Parse and visualize XSD schema definitions
- Select entities and attributes for metadata extraction
- Export your selection as JSON
- Interactive reference graph visualization

## Technology Stack

- **React** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:8080`.

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
npm test
```

Runs the Vitest suite (also run in CI on every push/PR to `main`, alongside lint and build).

## Deployment

Every push to `main` is published to GitHub Pages by [deploy.yml](.github/workflows/deploy.yml): https://imi-bigpicture.github.io/bp-metadata-browser/

This is a static application with no backend, database or authentication, so `npm run build` output (`dist/`) can also be served from any other static host. Two things to know:

- If the app is served from a subfolder, set `BASE_PATH` when building, for example `BASE_PATH=/bp-metadata-browser/ npm run build`.
- The host must serve `index.html` for unknown paths, or opening `/bpselect` directly gives a 404. The deploy workflow does this by copying `index.html` to `404.html`.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — how schema fetching, parsing, and config generation actually work.
- [KNOWN_ISSUES.md](KNOWN_ISSUES.md) — documented technical debt and gaps, and why each was left as-is rather than guessed at.

## Project Structure

```
src/
├── components/     # React components
├── pages/          # Page components
├── services/       # Data fetching and parsing services
├── types/          # TypeScript type definitions
├── hooks/          # Custom React hooks
└── lib/            # Utility functions
```

## Author

Originally created and authored by Emre Balsever. Contributed to the imi-bigpicture organization as an open-source project ([imi-bigpicture/bp-metadata-browser](https://github.com/imi-bigpicture/bp-metadata-browser)); see [LICENSE](LICENSE) for the copyright notice.

## License

Apache License 2.0 — see [LICENSE](LICENSE).

## Note

This codebase was developed with the assistance of AI coding tools.
