# Complete NPM Package Publishing Guide

**Follow this guide line-by-line to create and publish packages to both public (npmjs.com) and private (GitHub Packages) registries. Every step—from creating folders to publishing—is included.**

---

## Before You Start: Prerequisites

### 1. Verify Node.js and npm

**Why:** npm runs on Node.js. The registry and tooling expect a recent Node version. Older versions may fail during publish or produce incompatible packages.

```bash
node --version   # Expected: v18.x.x or higher
npm --version    # Expected: 9.x.x or higher
```

If not installed: https://nodejs.org/

---

### 2. Create Required Accounts

**Why:** npm needs to know who is publishing. Public packages require an npmjs.com account. Private packages use GitHub Packages, which uses your GitHub identity and permissions.

| Registry | Account | Sign Up URL |
|----------|---------|-------------|
| **Public npm** | npmjs.com | https://www.npmjs.com/signup |
| **Private (GitHub Packages)** | GitHub | https://github.com/join |

---

### 3. Enable 2FA on npm (Required for publishing)

**Why:** npm requires Two-Factor Authentication for publishing to reduce account takeover and malicious package uploads. You'll enter a 6-digit code from your authenticator app each time you publish.

1. Go to https://www.npmjs.com/ and sign in
2. Click your profile picture → **Account Settings**
3. Under **Security**, enable **Two-Factor Authentication**
4. Use an authenticator app (Google Authenticator, Authy, etc.)

---

## Part A: Create and Publish a PUBLIC Package (From Scratch)

**What we're doing:** Creating a React component package from scratch and publishing it to the public npm registry (npmjs.com). Anyone can discover and install it with `npm install your-package-name`.

---

### Step A1: Create the Package Folder Structure

**Why:** npm publishes the contents of a single directory. You need a dedicated folder for your package with a clear structure.

```bash
mkdir my-public-package
cd my-public-package
mkdir src
```

**Resulting structure:**
```
my-public-package/
└── src/
```

---

### Step A2: Create package.json

**Why:** `package.json` is the manifest npm uses. It defines the package name, version, entry points, dependencies, and what files get published. Without it, `npm publish` fails.

Create `package.json` in the package root:

```json
{
  "name": "YOUR-UNIQUE-PACKAGE-NAME",
  "version": "1.0.0",
  "description": "Your package description",
  "main": "dist/index.umd.cjs",
  "module": "dist/index.js",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.umd.cjs"
    }
  },
  "scripts": {
    "build": "vite build",
    "test": "node test.js"
  },
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "vite": "^6.0.3"
  },
  "keywords": ["react", "components"],
  "author": "",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR-USERNAME/YOUR-REPO.git"
  },
  "bugs": {
    "url": "https://github.com/YOUR-USERNAME/YOUR-REPO/issues"
  },
  "homepage": "https://YOUR-USERNAME.github.io/YOUR-REPO/",
  "engines": { "node": ">=18.0.0" },
  "files": ["dist"]
}
```

**Replace:**
- `YOUR-UNIQUE-PACKAGE-NAME` – Must be globally unique on npm. Check at https://www.npmjs.com/package/your-name (404 = available)
- `YOUR-USERNAME` / `YOUR-REPO` – Your GitHub username and repo name (optional but recommended)

**Key fields explained:**
- `main` / `module` / `exports` – Tell bundlers and Node where to find the built code
- `files: ["dist"]` – Only the `dist/` folder is published; keeps the package small
- `peerDependencies` – React is provided by the consumer; we don't bundle it

---

### Step A3: Create vite.config.js

**Why:** Vite builds your React/JSX source into `dist/` as ESM and UMD. npm publishes the built output, not the source. This config sets up library mode and externalizes React.

Create `vite.config.js`:

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.jsx',
      name: 'MyPackageComponents',
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: [
        { format: 'es', entryFileNames: 'index.js' },
        {
          format: 'umd',
          name: 'MyPackageComponents',
          entryFileNames: 'index.umd.cjs',
          globals: { react: 'React', 'react-dom': 'ReactDOM' },
        },
      ],
    },
  },
});
```

**Key fields explained:**

| Field | Purpose |
|-------|---------|
| `plugins: [react()]` | Enables JSX/React compilation. Without this, Vite won't understand `.jsx` files. |
| `build.lib` | Switches from app mode to **library mode**. Produces a bundle meant to be imported by other projects, not run standalone. |
| `build.lib.entry` | The file Vite uses as the entry point. All exports from this file become the public API of your package. |
| `build.lib.name` | The global variable name for UMD builds. Used when someone loads your package via `<script>` in a browser. |
| `build.lib.fileName` | Base name for output files. With two formats, you get `index.js` and `index.umd.cjs`. |
| `rollupOptions.external` | Tells Vite **not** to bundle React. The consumer's app provides React, so we avoid duplicating it and keep the package small. |
| `output.format: 'es'` | ESM output for modern bundlers (Vite, Webpack 5). Enables tree-shaking. |
| `output.format: 'umd'` | Universal output for older setups and `<script>` tags. Works in Node and browsers without a bundler. |
| `output.globals` | Maps `react` and `react-dom` to the global variables `React` and `ReactDOM` in UMD builds. Required when using `external`. |

---

### Step A4: Create the React Component

**Why:** This is the main export your consumers will use. Replace with your own component logic.

Create `src/MyComponent.jsx`:

```jsx
import React from 'react';

export function MyComponent({ name = 'World' }) {
  return <div>Hello, {name}!</div>;
}

export default MyComponent;
```

---

### Step A5: Create src/index.jsx (Entry Point)

**Why:** This is the file Vite imports. It re-exports all public components so consumers can `import { MyComponent } from 'your-package'`.

Create `src/index.jsx`:

```jsx
export { MyComponent } from './MyComponent';
export { default } from './MyComponent';
```

---

### Step A6: Create test.js

**Why:** Tests verify the build works and exports are correct before publishing. Prevents shipping broken code.

Create `test.js` in the package root:

```javascript
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

let passed = 0, failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
    passed++;
  } catch (err) {
    console.log(`✗ ${name}`);
    console.log(`  ${err.message}`);
    failed++;
  }
}

test('build completes successfully', () => {
  execSync('npm run build', { stdio: 'pipe' });
});

test('dist/index.js exists', () => {
  if (!fs.existsSync(path.join(__dirname, 'dist', 'index.js')))
    throw new Error('dist/index.js not found');
});

test('dist/index.umd.cjs exists', () => {
  if (!fs.existsSync(path.join(__dirname, 'dist', 'index.umd.cjs')))
    throw new Error('dist/index.umd.cjs not found');
});

test('MyComponent is exported', () => {
  const pkg = require('./dist/index.umd.cjs');
  if (typeof pkg.MyComponent !== 'function') throw new Error('MyComponent should be a function');
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
```

**Update** `MyComponent` to match your component name if different.

---

### Step A7: Create README.md (Optional but Recommended)

**Why:** The README is shown on the npm package page. It helps users understand how to install and use your package. Include install steps, usage examples, and API docs.

Create `README.md`:

```markdown
# Your Package Name

Brief description.

## Install

npm install your-package-name

## Usage

import { MyComponent } from 'your-package-name';

<MyComponent name="World" />
```

**Note:** To include README in the published package, add `"README.md"` to the `files` array in `package.json`. npm also shows README from the repo if linked.

---

### Step A8: Create .npmignore

**Why:** Excludes files from the published tarball. Even with `files: ["dist"]`, `.npmignore` prevents accidental inclusion of source, tests, or secrets.

Create `.npmignore`:

```
node_modules/
src/
*.jsx
vite.config.js
test.js
.git/
.env
.env.*
```

---

### Step A9: Install Dependencies, Build, and Test

**Why:** `npm install` fetches Vite and React. `npm run build` produces `dist/`. `npm test` verifies everything works.

```bash
npm install
npm run build
npm test
```

**Expected:** `4 passed, 0 failed`

---

### Step A10: Log In to npm

**Why:** npm must verify your identity before allowing you to publish. Login stores credentials in `~/.npmrc`.

```bash
npm login
```

Enter: username, password, email, OTP (from 2FA app).

**Success:** `Logged in as YOUR-USERNAME on https://registry.npmjs.org/`

---

### Step A11: Publish to Public npm

**Why:** `npm publish` uploads the `dist/` folder (and files listed in `files`) to the registry.

```bash
npm publish --access public
```

**Success:** `+ your-package-name@1.0.0`

---

### Step A12: Verify and Update Later

**Verify:** Visit https://www.npmjs.com/package/YOUR-PACKAGE-NAME

**To update:** Make changes, then:

```bash
npm run build
npm version patch   # or minor / major
npm publish
```

---

## Part B: Create and Publish a PRIVATE Package (From Scratch)

**What we're doing:** Creating a React component package from scratch and publishing it to GitHub Packages. Private packages require authentication to install.

---

### Step B1: Create a GitHub Personal Access Token

**Why:** GitHub Packages does not use your GitHub password. A PAT with scopes proves you have permission to publish.

1. Go to https://github.com/ → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Scopes: `read:packages`, `write:packages`, `repo`
4. Copy the token (you won't see it again)

---

### Step B2: Create a GitHub Repository

**Why:** GitHub Packages ties each package to a repository. The `repository` field in `package.json` is required.

1. Go to https://github.com/new
2. Create repo (e.g., `my-company-packages`)
3. Note your **GitHub username** and **repo name**

---

### Step B3: Create the Package Folder Structure

```bash
mkdir my-private-package
cd my-private-package
mkdir src
```

---

### Step B4: Create package.json

**Why:** Private packages use **scoped names** (`@username/package-name`). The scope tells npm to use GitHub Packages. `publishConfig.registry` tells npm where to publish.

Create `package.json`:

```json
{
  "name": "@YOUR-GITHUB-USERNAME/my-private-package",
  "version": "1.0.0",
  "description": "A private React component package",
  "main": "dist/index.umd.cjs",
  "module": "dist/index.js",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.umd.cjs"
    }
  },
  "scripts": {
    "build": "vite build",
    "test": "node test.js"
  },
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "vite": "^6.0.3"
  },
  "private": false,
  "publishConfig": {
    "registry": "https://npm.pkg.github.com/YOUR-GITHUB-USERNAME"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR-GITHUB-USERNAME/YOUR-REPO.git",
    "directory": "my-private-package"
  },
  "engines": { "node": ">=18.0.0" },
  "files": ["dist"]
}
```

**Replace:**
- `YOUR-GITHUB-USERNAME` – Your GitHub username (lowercase)
- `YOUR-REPO` – Your GitHub repo name
- `directory` – Subfolder name if this package lives in a monorepo

---

### Step B5: Create .npmrc

**Why:** `.npmrc` tells npm: (1) for packages under `@yourusername`, use GitHub's registry; (2) here is the auth token. Without it, npm would try the public registry and fail.

Create `.npmrc` in the package root:

```
@YOUR-GITHUB-USERNAME:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

**Replace:**
- `YOUR-GITHUB-USERNAME` – Your GitHub username
- `YOUR_GITHUB_TOKEN` – The token from Step B1

**Security:** Create `.gitignore` next (Step B5a) so `.npmrc` is never committed.

---

### Step B5a: Create .gitignore (Private Package)

**Why:** `.gitignore` prevents sensitive files from being committed. For private packages, `.npmrc` contains your GitHub token—if committed, anyone with repo access could use it. Create this **before** or **right after** `.npmrc` so you never accidentally `git add .npmrc`.

Create `.gitignore` in the package root:

```
# Dependencies
node_modules/

# CRITICAL: Never commit .npmrc—it contains your GitHub token
.npmrc

# Build output (optional to ignore; npm publishes from dist/)
dist/
build/

# Environment and secrets
.env
.env.*
!.env.example

# OS and IDE
.DS_Store
Thumbs.db
.idea/
.vscode/
*.log
```

**Key entries explained:**

| Entry | Why |
|-------|-----|
| `.npmrc` | Contains your GitHub Personal Access Token. **Never commit.** |
| `node_modules/` | Dependencies are installed via `npm install`; no need in git |
| `dist/` | Built output; can be regenerated with `npm run build` |
| `.env` | Often holds secrets; keep out of version control |

---

### Step B6: Create .npmrc.example (Template for Team)

**Why:** Team members can copy this to `.npmrc` and add their own token. The example is committed; the real `.npmrc` is not.

Create `.npmrc.example`:

```
# Copy to .npmrc:  cp .npmrc.example .npmrc
# Replace YOUR-GITHUB-USERNAME and YOUR_GITHUB_TOKEN

@YOUR-GITHUB-USERNAME:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

---

### Step B7: Create vite.config.js, src/, test.js, README.md, .npmignore

Create the same files as in Part A (Steps A3–A8), but use your component name and update `test.js` to check for your exported component. Add README.md with install and usage instructions.

---

### Step B8: Install, Build, Test, Publish

```bash
npm install
npm run build
npm test
npm publish
```

**Success:** `+ @yourusername/my-private-package@1.0.0`

---

### Step B9: Consuming the Private Package

**Why:** Consumers need their own `.npmrc` so npm knows to fetch from GitHub and has a token.

In the consumer project, create `.npmrc`:

```
@YOUR-GITHUB-USERNAME:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

Then:

```bash
npm install @YOUR-GITHUB-USERNAME/my-private-package
```

---

## Part C: Quick Reference – Commands Only

### Public Package (from scratch)

```bash
mkdir my-public-package && cd my-public-package
mkdir src
# Create: package.json, vite.config.js, src/index.jsx, src/MyComponent.jsx, test.js, .npmignore
npm install
npm run build
npm test
npm login
npm publish --access public
```

### Private Package (from scratch)

```bash
mkdir my-private-package && cd my-private-package
mkdir src
# Create: package.json, .npmrc, .npmrc.example, .gitignore, vite.config.js, src/, test.js, .npmignore
npm install
npm run build
npm test
npm publish
```

---

## Part D: Errors & Solutions (Team Knowledge Base)

**Add errors your team encounters below, with the solution. This section grows over time.**

---

### Error: "Package name already exists"

**Cause:** The name is taken on npm.

**Solution:** Choose a different name. Check at https://www.npmjs.com/package/your-name (404 = available). Or use a scoped name: `@yourusername/package-name` (then `npm publish --access public`).

---

### Error: "403 Forbidden" (GitHub Packages)

**Cause:** Authentication or permissions issue.

**Solution:** Token must have `write:packages` and `repo` scopes. Package name must be `@YOUR-GITHUB-USERNAME/package-name`. `repository.url` in package.json must match your actual repo.

---

### Error: "401 Unauthorized"

**Cause:** Not logged in or invalid credentials.

**Solution:** **Public:** Run `npm login` again. **Private:** Check `.npmrc` has correct token; token may have expired—create a new one.

---

### Error: "Cannot publish over existing version"

**Cause:** You're trying to republish the same version. npm versions are immutable.

**Solution:** Run `npm version patch` (or minor/major) before `npm publish`.

---

### Error: "404 Not Found" when installing private package

**Cause:** Consumer doesn't have auth or the right registry.

**Solution:** Consumer project needs `.npmrc` with registry and auth token. Package name in `npm install` must match exactly (including scope).

---

### Error: "Repository not found" (GitHub Packages)

**Cause:** Repo doesn't exist or you don't have access.

**Solution:** Ensure the repo exists and you have push access. `repository.url` in package.json must be correct. For monorepos, `directory` must point to the right subfolder.

---

### Add More Errors Here

**Template:** Copy and fill in as your team encounters new errors:

```
### Error: [Error message]

**Cause:** [Why it happens]

**Solution:** [Steps to fix]
```

---

## Checklist Before Publishing

### Public Package
- [ ] Unique package name chosen and verified (404 on npmjs.com)
- [ ] `package.json` created with correct `name`, `main`, `module`, `exports`, `files`
- [ ] `vite.config.js`, `src/`, `test.js`, `.npmignore` created
- [ ] `npm run build` completes
- [ ] `npm test` passes
- [ ] `npm login` completed
- [ ] `npm publish --access public` succeeds

### Private Package
- [ ] GitHub token created with `read:packages`, `write:packages`, `repo`
- [ ] GitHub repository created
- [ ] `package.json` created with scoped name, `publishConfig`, `repository`
- [ ] `.npmrc` created with username and token (never committed)
- [ ] `.gitignore` created with `.npmrc` listed (prevents token commit)
- [ ] `.npmrc.example` created for team
- [ ] `npm run build` completes
- [ ] `npm test` passes
- [ ] `npm publish` succeeds

---

**You're done!** Follow this guide step-by-step to create and publish both public and private npm packages.
