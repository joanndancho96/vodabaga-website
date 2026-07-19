import { createRouter as createRouterTree } from '@tanstack/react-router';
import { Route as indexRoute } from './routes/index';

// Zero-Cost Consolidated Router Framework
export function createRouter() {
  return createRouterTree({
    routeTree: indexRoute,
    defaultPreload: 'intent',
  });
}

// Map it so the builder can find it under the other name
export const getRouter = createRouter;

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}