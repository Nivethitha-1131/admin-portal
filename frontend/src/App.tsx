// ============================================================
// APP ROOT — TanStack Router setup with 5 routes
// ============================================================

import React from 'react';
import {
  createRouter,
  createRoute,
  createRootRoute,
  RouterProvider,
  Outlet,
  redirect
} from '@tanstack/react-router';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import TeamsPage from './pages/TeamsPage';
import EvaluationPage from './pages/EvaluationPage';

// Root route
const rootRoute = createRootRoute({
  component: () => <Outlet />
});

// Landing
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage
});

// Login
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage
});

// Dashboard (protected)
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  beforeLoad: () => {
    if (!sessionStorage.getItem('username')) {
      throw redirect({ to: '/login' });
    }
  },
  component: DashboardPage
});

// Teams (protected)
const teamsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/teams',
  beforeLoad: () => {
    if (!sessionStorage.getItem('username')) {
      throw redirect({ to: '/login' });
    }
  },
  component: TeamsPage
});

// Evaluation (protected)
const evaluationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/evaluation',
  beforeLoad: () => {
    if (!sessionStorage.getItem('username')) {
      throw redirect({ to: '/login' });
    }
  },
  component: EvaluationPage
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  loginRoute,
  dashboardRoute,
  teamsRoute,
  evaluationRoute
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
