# Consumer Example - React App

This React app consumes and renders components from both the **public** and **private** tutorial packages.

## Local Development (before publishing)

1. **Build both packages first:**
   ```bash
   cd ../01-public-package && npm install && npm run build
   cd ../02-private-package && npm install && npm run build
   cd ../03-consumer-example
   ```

2. The private package is configured for `@VijayaprasathSekar/tutorial-private-utils` (Vite alias points to local `02-private-package`).

3. **Run the consumer app:**
   ```bash
   cd 03-consumer-example
   npm install
   npm run dev
   ```

4. Open http://localhost:5173

The Vite config uses path aliases to resolve packages from the sibling directories, so no `npm link` is needed for local development.

## After Publishing

1. Install the public package: `npm install tutorial-awesome-utils`
2. For the private package: add `.npmrc` with your GitHub token, then `npm install @VijayaprasathSekar/tutorial-private-utils`
3. Update the import in `App.jsx` to use your actual GitHub username for the private package
4. Run `npm run dev`
