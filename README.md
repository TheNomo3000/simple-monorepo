# simple-monorepo

A simple monorepo using pnpm workspaces.

## Structure

```
simple-monorepo/
├── apps/                         # Applications
│   └── web/                      # Example web app
├── lib/                          # Shared libraries organized by type
│   ├── typescript/               # TypeScript libraries (esbuild + tsc)
│   │   ├── format/              # Formatting utilities
│   │   └── validators/          # Validation utilities
│   └── angular/                  # Angular libraries (ng-packagr)
│       ├── debounce/            # Debounce directive
│       └── highlight/           # Highlight directive
├── dist/                         # Compiled output (centralized)
│   ├── format/
│   ├── validators/
│   ├── debounce/
│   └── highlight/
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- pnpm (`npm install -g pnpm`)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

### Build

Build all libraries to `dist` folders:
```bash
pnpm build
```

Build specific library:
```bash
pnpm --filter @simple-monorepo/format build
pnpm --filter @simple-monorepo/validators build
pnpm --filter @simple-monorepo/debounce build
pnpm --filter @simple-monorepo/highlight build
```

Clean all build artifacts:
```bash
pnpm clean
```

### Test

```bash
pnpm test
```

## Build Configuration

### TypeScript Libraries (`@simple-monorepo/format`, `@simple-monorepo/validators`)
- **Build tool**: `esbuild` for JavaScript compilation + `tsc` for type definitions
- **Output**: Centralized in `dist/<package-name>/` with `.js`, `.d.ts`, and source maps
- **Format**: ESM (ES Modules)
- **Config**: `tsconfig.json` + `build.mjs`

### Angular Libraries (`@simple-monorepo/debounce`, `@simple-monorepo/highlight`)
- **Build tool**: `ng-packagr`
- **Output**: Centralized in `dist/<package-name>/` with FESM2022 bundles and type definitions
- **Format**: Angular Package Format (APF)
- **Config**: `ng-package.json` + `tsconfig.json`

## Workspace Commands

Run commands in all workspaces:
```bash
pnpm -r <command>
```

Run commands in a specific workspace:
```bash
pnpm --filter <workspace-name> <command>
```

## Version Management with Changesets

This project uses [Changesets](https://github.com/changesets/changesets) to manage versions and changelogs.

### Workflow

1. **Make changes to packages** - Edit code in any package

2. **Create a changeset** - Describe what changed:
   ```bash
   pnpm changeset
   ```
   This will prompt you to:
   - Select which packages changed
   - Choose the type of change (major, minor, patch)
   - Write a summary of the changes

3. **Version packages** - Update package.json versions:
   ```bash
   pnpm version
   ```
   This will:
   - Update versions in all changed packages
   - Update internal dependencies
   - Generate CHANGELOG.md files
   - Delete the changeset files

4. **Publish packages** - Build and publish to npm:
   ```bash
   pnpm release
   ```
   This will:
   - Build all packages
   - Publish them to npm in the correct order

### Changeset Commands

```bash
# Create a new changeset
pnpm changeset

# Update package versions based on changesets
pnpm version

# Build and publish packages
pnpm release

# Check changeset status
pnpm changeset status
```

## 3️⃣ Resumen del flujo con monorepo + pnpm

| Paso | Herramienta | Qué hace |
|------|-------------|----------|
| **Gestionar dependencias locales** | pnpm workspaces | Usa `workspace:*` para linkear paquetes locales |
| **Registrar cambios** | changesets | Define qué paquetes cambian y tipo de versión |
| **Actualizar versiones** | changesets + pnpm | Cambia automáticamente `package.json` y referencias locales |
| **Publicar** | pnpm publish / changesets | Publica paquetes en orden correcto según dependencias |
