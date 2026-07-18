import { createRouter as createRouterTree } from '@tanstack/react-router';
import { Route as indexRoute } from './routes/index';

// Zero-Cost Consolidated Router Framework
export function createRouter() {
  return createRouterTree({
    routeTree: indexRoute,
    defaultPreload: 'intent',
  });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}