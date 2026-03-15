# @VijayaprasathSekar/tutorial-private-utils

A sample **private** React component package for GitHub Packages. Created for the NPM Package Publishing Tutorial.

> **Before publishing**: Create `.npmrc` from `.npmrc.example` and add your GitHub token.

## Setup for Publishing

1. Create a GitHub Personal Access Token with `read:packages`, `write:packages`, `repo` scopes
2. Copy `.npmrc.example` to `.npmrc`
3. Replace placeholders in `.npmrc` with your username and token
4. Update `package.json` name and repository URL

## Installation (After Publishing)

Create `.npmrc` in your project:

```
@VijayaprasathSekar:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Then:

```bash
npm install @VijayaprasathSekar/tutorial-private-utils
```

## Usage

```jsx
import { MaskedInput } from '@VijayaprasathSekar/tutorial-private-utils';

function MyForm() {
  return (
    <MaskedInput
      placeholder="Enter credit card or SSN"
      visibleChars={4}
    />
  );
}
```

## API

| Component | Description |
|-----------|-------------|
| `MaskedInput` | Input that masks sensitive data when blurred |

## License

UNLICENSED (Private)
