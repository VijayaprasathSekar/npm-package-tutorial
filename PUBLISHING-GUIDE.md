# Complete NPM Package Publishing Guide

**Follow this guide line-by-line to publish your package to both public (npmjs.com) and private (GitHub Packages) registries.**

---

## Before You Start: Prerequisites

### 1. Verify Node.js and npm

**Why:** npm runs on Node.js. The registry and tooling expect a recent Node version. Older versions may fail during publish or produce incompatible packages.

Open your terminal and run:

```bash
node --version
```

**Expected:** `v18.x.x` or higher. If not installed: https://nodejs.org/

```bash
npm --version
```

**Expected:** `9.x.x` or higher.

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

## Part A: Publish a PUBLIC Package

**What we're doing:** Publishing a **React component** package to the public npm registry (npmjs.com). Anyone can discover and install it with `npm install your-package-name` and use the components in their React app.

### Step A1: Open Terminal and Navigate

**Why:** `npm publish` runs in the current directory and uses the `package.json` there. You must be inside the package folder so npm knows what to publish.

From your project root (where you cloned or created `npm-package-tutorial`):

```bash
cd 01-public-package
```

If you're not in the project root, use the full path: `cd /path/to/npm-package-tutorial/01-public-package`

---

### Step A2: Choose a Unique Package Name

**Why:** npm has a single global namespace. Two packages cannot share the same name. If you try to publish a name that exists, npm will reject it. Checking first avoids failed publish attempts.

Package names on npm are **globally unique**. You must pick a name no one else has used.

1. Open your browser and go to: `https://www.npmjs.com/package/your-chosen-name`
2. Replace `your-chosen-name` with your desired name (e.g., `my-awesome-utils-johndoe`)
3. If you see **404 - Not Found**, the name is available
4. If you see a package page, choose a different name

**Tip:** Add your username or a unique suffix to avoid conflicts (e.g., `my-utils-vijayaprasath`).

---

### Step A3: Edit package.json

**Why:** The `name` in `package.json` is what npm uses as the package identifier. It must match the unique name you chose. This is also how users will install it: `npm install your-package-name`.

Open `01-public-package/package.json` and change the `"name"` field to your unique name:

```json
{
  "name": "YOUR-UNIQUE-PACKAGE-NAME",
  ...
}
```

**Example:** `"name": "my-awesome-utils-vijayaprasath"`

*(Optional but recommended: Update `repository`, `bugs`, and `homepage` URLs if you have a GitHub repo.)*

---

### Step A4: Build and Run Tests (Verify Package Works)

**Why:** This package publishes built React components (not source). `npm test` runs the build and verifies the output. Publishing broken code affects everyone who installs your package—tests catch errors early.

```bash
npm install
npm run build
npm test
```

**Expected output:**
```
✓ build completes successfully
✓ dist/index.js exists
✓ dist/index.umd.cjs exists
✓ GreetingCard is exported

4 passed, 0 failed
```

If any test fails, fix the code before publishing.

---

### Step A5: Log In to npm

**Why:** npm must verify your identity before allowing you to publish. Login stores credentials locally (in `~/.npmrc`) so subsequent commands know you're authorized. Without login, `npm publish` will fail with 401 Unauthorized.

```bash
npm login
```

You will be prompted for:

| Prompt | What to Enter |
|--------|---------------|
| **Username** | Your npmjs.com username |
| **Password** | Your npmjs.com password |
| **Email** | Your npm email (can be public) |
| **OTP** | 6-digit code from your 2FA app |

**Success:** You'll see `Logged in as YOUR-USERNAME on https://registry.npmjs.org/`

---

### Step A6: Publish to Public npm

**Why:** `npm publish` uploads your package to the registry. The package publishes the `dist/` folder (built by `npm run build`). Ensure you've run `npm run build` first—without it, there's nothing to publish.

```bash
npm publish --access public
```

**Success:** You'll see something like:
```
+ your-package-name@1.0.0
```

---

### Step A7: Verify Your Published Package

**Why:** Verification confirms the publish worked. The registry can sometimes report success but have issues. Installing in a fresh project proves that real users can install and use your package.

1. **In browser:** Go to `https://www.npmjs.com/package/YOUR-PACKAGE-NAME`
2. **Install test:** In a new React/Vite project, run:
   ```bash
   npm install YOUR-PACKAGE-NAME
   ```
   Then in your React component:
   ```javascript
   import { GreetingCard } from 'YOUR-PACKAGE-NAME';
   // Use: <GreetingCard name="Tutorial User" />
   ```

---

### Step A8: Updating Your Public Package Later

**Why:** You cannot republish the same version. npm treats version numbers as immutable. `npm version patch|minor|major` bumps the version in `package.json` and creates a git tag. Semantic versioning helps users know if an update is safe (patch = bug fix, minor = new feature, major = breaking change).

When you make changes and want to republish. From the project root:

```bash
cd 01-public-package

# Rebuild (required—changes must be in dist/)
npm run build

# Bump version (choose one)
npm version patch   # 1.0.0 → 1.0.1 (bug fixes)
npm version minor   # 1.0.0 → 1.1.0 (new features)
npm version major   # 1.0.0 → 2.0.0 (breaking changes)

# Publish
npm publish
```

---

## Part B: Publish a PRIVATE Package (GitHub Packages)

**What we're doing:** Publishing a **React component** package to GitHub Packages, a registry tied to your GitHub repos. Private packages are only installable by people with the right permissions and authentication.

### Step B1: Create a GitHub Personal Access Token

**Why:** GitHub Packages does not use your GitHub password for npm. Instead, you use a Personal Access Token (PAT) that has specific permissions. The token proves you have permission to publish and lets npm authenticate with GitHub's registry. Using a token is safer than a password because you can revoke it without changing your GitHub password.

1. Go to https://github.com/ and sign in
2. Click your profile picture → **Settings**
3. In the left sidebar, click **Developer settings**
4. Click **Personal access tokens** → **Tokens (classic)**
5. Click **Generate new token** → **Generate new token (classic)**
6. Give it a name (e.g., `npm-publish`)
7. Set expiration (e.g., 90 days or No expiration)
8. Check these scopes:
   - `read:packages` – Lets you (and CI) download/install packages from GitHub Packages
   - `write:packages` – Lets you publish new versions
   - `repo` – Required for private repos; GitHub needs this to link the package to your repository
9. Click **Generate token**
10. **Copy the token immediately** – you won't see it again!

---

### Step B2: Create a GitHub Repository (for the package)

**Why:** GitHub Packages ties each package to a GitHub repository. The `repository` field in `package.json` tells GitHub where the source code lives. The package appears under that repo, and GitHub uses repo visibility (public/private) to control who can install the package.

1. Go to https://github.com/new
2. Repository name: e.g., `npm-package-tutorial` or `my-private-package`
3. Choose **Public** or **Private** (private repo = private package by default)
4. Do **not** initialize with README if you're pushing existing code
5. Click **Create repository**
6. Note your **GitHub username** and **repository name**

---

### Step B3: Navigate to the Private Package

From the project root:

```bash
cd 02-private-package
```

---

### Step B4: Edit package.json

**Why:** Private packages use **scoped names** (`@username/package-name`). The scope tells npm to look in GitHub Packages instead of the public registry. `publishConfig.registry` tells npm where to publish. `repository.url` is required by GitHub—it links the package to your repo so the package page can show source code and issues.

Open `02-private-package/package.json` and replace **all** placeholders:

| Placeholder | Replace With |
|-------------|--------------|
| `YOUR-GITHUB-USERNAME` | Your actual GitHub username (lowercase) |
| `npm-package-tutorial` | Your repo name (if different) |

**Example** (if your GitHub username is `johndoe` and repo is `npm-package-tutorial`):

```json
{
  "name": "@johndoe/tutorial-private-utils",
  "version": "1.0.0",
  "description": "A sample private NPM package with React components - GitHub Packages tutorial",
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
  "publishConfig": {
    "registry": "https://npm.pkg.github.com/johndoe"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/johndoe/npm-package-tutorial.git",
    "directory": "02-private-package"
  },
  "engines": { "node": ">=18.0.0" },
  "files": ["dist"]
}
```

**Important:** The `repository.url` must point to a real GitHub repo that exists and that you can push to.

---

### Step B5: Create .npmrc File

**Why:** `.npmrc` configures where npm looks for packages and how to authenticate. The first line says: "For packages under `@yourusername`, use GitHub's registry." The second line provides your auth token so npm can publish and install. Without this, npm would try the public registry and fail.

From the `02-private-package` directory:

```bash
cp .npmrc.example .npmrc
```

Open `.npmrc` and replace:

| Placeholder | Replace With |
|-------------|--------------|
| `YOUR-GITHUB-USERNAME` | Your GitHub username |
| `YOUR_GITHUB_TOKEN` | The token you created in Step B1 |

**Final .npmrc should look like** (with your real values):

```
@johndoe:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Security:** `.npmrc` is in `.gitignore` – never commit it with your token. If you did, anyone with repo access could use your token.

---

### Step B6: Build and Run Tests

**Why:** Same as public packages—this package publishes built React components. `npm test` runs the build and verifies the output before publishing.

```bash
npm install
npm run build
npm test
```

**Expected:**
```
✓ build completes successfully
✓ dist/index.js exists
✓ dist/index.umd.cjs exists
✓ MaskedInput is exported

4 passed, 0 failed
```

---

### Step B7: Log In to GitHub Packages (Skip if .npmrc has token)

**Why:** When your project has `.npmrc` with the auth token (from Step B5), npm uses it automatically—no login needed. Every `npm publish` and `npm install` will read the token from `.npmrc`. You only need `npm login` if you chose not to put the token in the project (e.g., on a shared machine).

**If you created `.npmrc` in Step B5:** Skip this step. Go directly to Step B8.

**If you did not create `.npmrc`** (e.g., using a shared machine):

```bash
npm login --registry=https://npm.pkg.github.com
```

| Prompt | What to Enter |
|--------|---------------|
| **Username** | Your GitHub username |
| **Password** | Your GitHub Personal Access Token (not your GitHub password) |
| **Email** | Any valid email |

---

### Step B8: Publish to GitHub Packages

**Why:** Because `publishConfig.registry` and `.npmrc` point to GitHub, `npm publish` uploads to GitHub Packages instead of npmjs.com. The package publishes the `dist/` folder—ensure you've run `npm run build` first. The package will be private if the linked repo is private; otherwise it's public on GitHub Packages.

```bash
npm publish
```

**Success:** You'll see something like:
```
+ @johndoe/tutorial-private-utils@1.0.0
```

---

### Step B9: Verify Your Private Package

**Why:** Confirms the package was published and is visible in your GitHub account. You can also check package metadata and download stats here.

1. Go to https://github.com/YOUR-USERNAME?tab=packages
2. Or: Your repo → **Packages** (right sidebar)
3. You should see `tutorial-private-utils` (or your package name)

---

### Step B10: Consuming Your Private Package Elsewhere

**Why:** Private packages require authentication to install. The consumer project needs its own `.npmrc` so that when it runs `npm install @you/package`, npm knows to ask GitHub's registry and has a token to authenticate. Without this, `npm install` would look at the public registry, not find the package, and fail with 404.

1. Create `.npmrc` in that project's root:

```
@YOUR-GITHUB-USERNAME:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

2. Install:

```bash
npm install @YOUR-GITHUB-USERNAME/tutorial-private-utils
```

3. Use in your React app:

```javascript
import { MaskedInput } from '@johndoe/tutorial-private-utils';
// Use: <MaskedInput placeholder="Enter credit card" visibleChars={4} />
```

---

### Step B11: Updating Your Private Package

From the project root:

```bash
cd 02-private-package
npm run build
npm version patch
npm publish
```

---

## Part C: Quick Reference – Commands Only

### Public Package (from project root)

```bash
cd 01-public-package
# 1. Edit package.json "name" to unique value
# 2. Check https://www.npmjs.com/package/your-name (must be 404)
npm install
npm run build
npm test
npm login
npm publish --access public
# Verify: https://www.npmjs.com/package/your-package-name
```

### Private Package (from project root)

```bash
cd 02-private-package
# 1. Create GitHub token (read:packages, write:packages, repo)
# 2. Edit package.json: name, publishConfig.registry, repository.url
# 3. cp .npmrc.example .npmrc
# 4. Edit .npmrc: replace YOUR-GITHUB-USERNAME and YOUR_GITHUB_TOKEN
npm install
npm run build
npm test
npm publish
# Verify: https://github.com/YOUR-USERNAME?tab=packages
```

---

## Troubleshooting

### "Package name already exists" (Public)

- Choose a different name. Check availability at https://www.npmjs.com/package/your-name
- Use a scoped name: `@yourusername/package-name` (then `npm publish --access public`)

### "403 Forbidden" (GitHub Packages)

- Token must have `write:packages` and `repo` scopes
- Package name must be `@YOUR-GITHUB-USERNAME/package-name`
- `repository.url` in package.json must match your actual repo

### "401 Unauthorized"

- **Public:** Run `npm login` again
- **Private:** Check `.npmrc` has correct token; token may have expired

### "Cannot publish over existing version"

- Run `npm version patch` (or minor/major) before `npm publish`

### "404 Not Found" when installing private package

- Consumer project needs `.npmrc` with registry and auth token
- Package name in `npm install` must match exactly (including scope)

### "Repository not found" (GitHub Packages)

- Ensure the repo exists and you have access
- `repository.url` in package.json must be correct
- For monorepos, `directory` must point to the right subfolder

---

## Checklist Before Publishing

### Public Package
- [ ] Unique package name chosen and verified (404 on npmjs.com)
- [ ] `package.json` `name` updated
- [ ] `npm run build` completes
- [ ] `npm test` passes
- [ ] `npm login` completed
- [ ] `npm publish --access public` succeeds

### Private Package
- [ ] GitHub token created with `read:packages`, `write:packages`, `repo`
- [ ] GitHub repository created
- [ ] `package.json` updated: `name`, `publishConfig`, `repository`
- [ ] `.npmrc` created and filled with username and token
- [ ] `npm run build` completes
- [ ] `npm test` passes
- [ ] `npm publish` succeeds

---

**You're done!** Follow this guide step-by-step and you will successfully publish both public and private npm packages.
