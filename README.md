# Fog of war frontends

Composes microfrontends as a single react app using patchRoutesOnNavigation from react-router.

## Lazy loading frontends
Each microfrontend exposes a default export that is an array of routes to be patched to the main application. These routes are loaded lazily when the user navigates to them. We use the patchRoutesOnNavigation function to achieve this.

## Shared dependencies

There will have to be some shared dependencies, mainly react, react-dom and react-router. These will be bundled as ESM modules and referenced through an import map. Each microfrontend will externalize these dependencies during their build step and load them when they enter the host app.

In this case we use rolldown to create proper esm bundles and the importmap.

## Styling collisions

To avoid styling issues styles are loaded and unloaded per microfrontend, and instead of isolating the microfrontend's styles we should instead use css modules for the host app since that host app is much smaller and easier to isolate rather than the microfrontends.

Each application will have a single css sheet that we load and unload when the user navigates to the microfrontend. This ensures that the styles are isolated and do not interfere with the host app's styles.

## Running the applications

You can do pnpm -r preview to start all applications at once. Then go to localhost:5173
