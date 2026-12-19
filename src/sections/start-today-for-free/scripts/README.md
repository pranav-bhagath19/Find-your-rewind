# 21s Registry Scripts

## Overview

These utilities assemble a **shadcn-compatible component registry** for your project.
Running `node scripts/generate-registry.cjs` scans the codebase and produces/updates `registry.json` at the project root.

```
project
├── src/
│   ├── components/ui/*.{tsx,jsx}
│   ├── demo.tsx      # optional showcase file
│   └── index.css     # global CSS (required for cssVars extraction)
└── scripts/
    ├── generate-registry.cjs    # CLI entry-point
    └── lib/
        ├── component-utils.cjs
        ├── css-parser.cjs
        ├── package-utils.cjs
        └── registry-builder.cjs
```

## Quick start

```bash
pnpm install   # ensures dependencies such as @babel/* and postcss are present
node scripts/generate-registry.cjs
```

The command:

1. extracts metadata from every component in `src/components/ui`.
2. validates external package imports.
3. reads `src/index.css` for custom CSS variables and keyframes.
4. writes the final registry to `registry.json` and warns about missing npm dependencies.

## Public API

### generateRegistry(options)

The heart of the process (see `lib/registry-builder.cjs`).

Required options:

- `componentsDir` `string` – absolute path to the UI components folder.
- `registryPath` `string` – absolute path to the output `registry.json`.

Optional options:

- `demoFilePath` `string` – include a demo block if the file exists.
- `packageJsonPath` `string` – used for dependency sanity checks.
- `indexPath` `string` – global CSS; CSS variables are attached to every item.

### component-utils

- `getExternalDependencies(filePath)` → `Promise<string[]>`
- `getComponentFiles(dir)` → `string[]`

### css-parser

- `extractCssDetails(cssFilePath)` → `{ cssVars, css }`

### package-utils

- `getLatestPackageVersion(name)`
- `checkMissingDependencies(packageJsonPath, dependencies)`

## Example scenarios

### 1 – Standard run

Assume two components (`button.tsx`, `label.tsx`) and a demo file exist.

```bash
node scripts/generate-registry.cjs
Registry generation completed successfully.
```

Key fragment of the produced registry:

```json
{
  "items": [
    {
      "name": "button",
      "dependencies": ["@radix-ui/react-button", "class-variance-authority"],
      "files": [
        { "path": "src/components/ui/button.tsx", "type": "registry:component" }
      ]
    },
    {
      "name": "demo",
      "type": "registry:block",
      "files": [{ "path": "src/demo.tsx", "type": "registry:component" }]
    }
  ]
}
```

### 2 – Missing CSS file

If `src/index.css` is absent:

```
CSS file not found: /absolute/path/src/index.css
```

Generation still succeeds; `cssVars` are simply not attached.

### 3 – Missing dependency

When a component imports a package that is not declared in `package.json`:

```
Warning: The following dependencies found in components might be missing from package.json:
- framer-motion
Consider running 'pnpm add framer-motion'
```

### 4 – Excluding components already provided by 21st registry

If a local `21st-registry.json` lists a component, it is skipped during generation and only the remote URL is kept.

---

### Re-generating automatically

Add a script in `package.json`:

```json
{
  "scripts": {
    "registry": "node scripts/generate-registry.cjs"
  }
}
```

Now run `pnpm registry` whenever components change.

## Tests

Placeholders for automated tests live in `scripts/__tests__`. Add your cases using your favourite runner (Vitest, Jest, etc.).

## How it works under the hood

The scripts favour **zero-config discoverability** – every rule is encoded in code instead of JSON. Below is a concise walkthrough of the main helpers so that future maintainers can tweak behaviour quickly.

### lib/component-utils.cjs

1. `getComponentFiles(dir)`
   • Reads the `ui` folder, skips `index.tsx?`, returns every `*.tsx|*.jsx`.
2. `getExternalDependencies(file)`
   • Uses `@babel/parser` + `@babel/traverse` to collect all `ImportDeclaration`s that are _not_ local (`./`, `/`, `@/`).
   • Normalises scoped and nested imports (`@radix-ui/react-accordion/dist` → `@radix-ui/react-accordion`).
   • A second pass validates each entry against the npm registry (simple `https.get`) so false-positives are removed.

### lib/css-parser.cjs

Purpose: extract only the **non-default** CSS variables and any keyframes from `src/index.css` so they can be applied automatically inside CodeSandbox.

Algorithm (simplified):

1. Parse file with `postcss.parse`.
2. Collect three buckets: `theme`, `light` (`:root`) and `dark` (`.dark`).
3. Compare each bucket with a baked-in baseline (`defaultCssVars`). Any var whose value **differs** is retained, noise is dropped.
4. Walk `@keyframes` both inside and outside `@theme inline` blocks, building a serialisable object.
5. Return `{ cssVars, css }` which the registry-builder later merges into every item.

Edge cases handled:

- Missing or malformed CSS file → silently skipped.
- Non-variable declarations are ignored.

### lib/package-utils.cjs

`getLatestPackageVersion(name)`

- Recursively strips path segments (`react-icons/fa/FaSun` → `react-icons/fa`) until a valid package is found (HTTP 200) or nothing remains.
- Timeout and network errors resolve to `null` so the build never blocks.

`checkMissingDependencies(packageJson, deps)`

- Reads both `dependencies` and `devDependencies` once.
- Normalises each dep (`framer-motion@^12` → `framer-motion`).
- Warns at the end, printing a one-liner `pnpm add ...` suggestion.

### lib/registry-builder.cjs

Core pipeline inside `generateRegistry(options)`:

1. Load external URLs/names from local `21st-registry.json` to skip duplicates.
2. Scan component files → build `items` via `createRegistryItem`.
3. Optionally add a `demo` block.
4. Optionally merge `{ cssVars, css }` from `index.css` into every item.
5. Persist `registry.json` and run dependency checks.

The design keeps IO isolated – file reads/writes are limited to:

- component files
- `src/index.css`
- `package.json`
- `registry.json` & `21st-registry.json`

Updating behaviour typically means editing _one_ helper without touching the entry script.

---
