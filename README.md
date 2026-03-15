# NPM Package Publishing Tutorial

A complete, hands-on tutorial for publishing **public** and **private** NPM packages. Follow the guide line-by-line to publish successfully.

## 📺 Interactive KT Session (Slides)

**[https://vijayaprasath1801.github.io/npm-package-tutorial/](https://vijayaprasath1801.github.io/npm-package-tutorial/)**

An interactive Knowledge Transfer presentation that walks through the entire publishing process. It includes step-by-step slides covering:

- What is NPM and how registries work
- Project setup and `package.json` essentials
- Publishing to the **public** npm registry
- Publishing to **private** registries (GitHub Packages, Verdaccio)
- Authentication and `.npmrc` configuration
- CI/CD automation with GitHub Actions
- Best practices and security tips

Use it as a visual guide alongside the written [PUBLISHING-GUIDE.md](./PUBLISHING-GUIDE.md).

## 📁 Project Structure

```
npm-package-tutorial/
├── 01-public-package/          # Public React component package (npmjs.com)
├── 02-private-package/         # Private React component package (GitHub Packages)
├── 03-consumer-example/        # React app that renders both components
├── PUBLISHING-GUIDE.md         # ⭐ Complete step-by-step publishing guide
├── TUTORIAL.md                 # Alternative tutorial format
└── PUBLISH-STEPS.md            # Quick reference
```

## 🚀 Quick Start

**👉 [PUBLISHING-GUIDE.md](./PUBLISHING-GUIDE.md)** – Follow this guide exactly, line by line, to publish both public and private packages.

1. **Public package**: Part A – publish to npmjs.com
2. **Private package**: Part B – publish to GitHub Packages
3. **Test consumption**: Run `03-consumer-example` (React app) to render both components

## Prerequisites

- Node.js 18+ and npm
- npmjs.com account (for public packages)
- GitHub account (for private packages via GitHub Packages)

## What You'll Learn

- Publishing **React components** to npm
- Publishing to the **public** npm registry (npmjs.com)
- Publishing to **GitHub Packages** (private)
- Configuring `.npmrc` for private registries
- Consuming both public and private packages

---

**Start here:** [PUBLISHING-GUIDE.md](./PUBLISHING-GUIDE.md) · **Or view the slides:** [vijayaprasath1801.github.io/npm-package-tutorial](https://vijayaprasath1801.github.io/npm-package-tutorial/)
