import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import SkillsCatalog from './pages/SkillsCatalog';
import SkillLearning from './pages/SkillLearning';
import Profile from './pages/Profile';
import QuizAssessment from './pages/QuizAssessment';
import Layout from './components/layout/Layout';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

// Root layout component
function RootComponent() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  return (
    <>
      {isAuthenticated ? (
        <Layout>
          <Outlet />
        </Layout>
      ) : (
        <Outlet />
      )}
      <Toaster />
    </>
  );
}

// Root route with layout for authenticated pages
const rootRoute = createRootRoute({
  component: RootComponent,
});

// Landing page route (public)
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage,
});

// Dashboard route (protected)
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: Dashboard,
});

// Skills catalog route (protected)
const skillsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/skills',
  component: SkillsCatalog,
});

// Skill learning route (protected)
const skillLearningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/skills/$skillId/learn',
  component: SkillLearning,
});

// Quiz assessment route (protected)
const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/skills/$skillId/quiz',
  component: QuizAssessment,
});

// Profile route (protected)
const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: Profile,
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  dashboardRoute,
  skillsRoute,
  skillLearningRoute,
  quizRoute,
  profileRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
