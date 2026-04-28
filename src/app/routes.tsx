import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
  {
    path: '/',
    HydrateFallback: () => null,
    lazy: async () => {
      const mod = await import('./pages/HomePage');
      return { Component: mod.HomePage };
    },
  },
  {
    path: '/blog',
    HydrateFallback: () => null,
    lazy: async () => {
      const mod = await import('./pages/BlogPage');
      return { Component: mod.BlogPage };
    },
  },
]);
