# NPM Package Publishing Tutorial

A complete, hands-on tutorial for publishing **public** and **private** NPM packages. The guide walks you through creating packages from scratch—every folder, file, and config—and publishing to both npmjs.com and GitHub Packages.

---

## 📺 Interactive KT Session (Slides)

**[https://vijayaprasath1801.github.io/npm-package-tutorial/](https://vijayaprasath1801.github.io/npm-package-tutorial/)**

An interactive Knowledge Transfer presentation covering:

- What is NPM and how registries work
- Project setup and `package.json` essentials
- Publishing to the **public** npm registry
- Publishing to **private** registries (GitHub Packages, Verdaccio)
- Authentication and `.npmrc` configuration
- CI/CD automation with GitHub Actions
- Best practices and security tips

Use it alongside the written [PUBLISHING-GUIDE.md](./PUBLISHING-GUIDE.md).

---

## 📁 Project Structure

```
npm-package-tutorial/
├── 01-public-package/          # Example: public React component (npmjs.com)
├── 02-private-package/         # Example: private React component (GitHub Packages)
├── 03-consumer-example/        # React app that consumes both packages
├── 04-public-package/          # Another example public package
├── docs/                       # KT slides (GitHub Pages)
│   └── index.html
├── PUBLISHING-GUIDE.md         # ⭐ Complete from-scratch publishing guide
└── README.md
```

---

## 🚀 Quick Start

**👉 [PUBLISHING-GUIDE.md](./PUBLISHING-GUIDE.md)** – The main guide. It teaches you to create packages from scratch:

1. **Part A:** Create a public package (folders, package.json, vite.config.js, .npmrc, etc.) and publish to npmjs.com
2. **Part B:** Create a private package (package.json, .npmrc, .gitignore, etc.) and publish to GitHub Packages
3. **Part D:** Errors & Solutions – team knowledge base for common issues

**Example packages** (`01-public-package`, `02-private-package`) are for reference. The guide does not require them—you create your own structure step by step.

---

## Prerequisites

- Node.js 18+ and npm
- npmjs.com account (for public packages)
- GitHub account (for private packages via GitHub Packages)

---

## What You'll Learn

- Creating a publishable package **from scratch** (folders, package.json, vite.config.js, .npmrc, .gitignore)
- Publishing **React components** to the public npm registry
- Publishing to **GitHub Packages** (private)
- Configuring `.npmrc` and `.gitignore` for private registries
- Consuming both public and private packages

---

## Try the Example Consumer App

To run the React app that renders components from the example packages:

```bash
cd 01-public-package && npm install && npm run build
cd ../02-private-package && npm install && npm run build
cd ../03-consumer-example && npm install && npm run dev
```

Open http://localhost:5173

---

**Start here:** [PUBLISHING-GUIDE.md](./PUBLISHING-GUIDE.md) · **Slides:** [vijayaprasath1801.github.io/npm-package-tutorial](https://vijayaprasath1801.github.io/npm-package-tutorial/)
